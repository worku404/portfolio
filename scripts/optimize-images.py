"""Optimize repository raster images to WebP and sync TypeScript dimension metadata.

Usage:
    Optimize all raster images under public/images and update references:
        python scripts/optimize-images.py

    Preview planned changes without modifying files:
        python scripts/optimize-images.py --dry-run

    Ingest a future image into a target category folder under public/images:
        python scripts/optimize-images.py --add path/to/raw.png --category projects --subdir bunavision
"""

from __future__ import annotations

import argparse
from dataclasses import dataclass
from pathlib import Path
from typing import Final
import xml.etree.ElementTree as ET
from PIL import Image, ImageOps


RASTER_EXTENSIONS: Final[frozenset[str]] = frozenset({".png", ".jpg", ".jpeg", ".webp"})
SKIP_EXTENSIONS: Final[frozenset[str]] = frozenset({".svg"})
TEXT_SCAN_EXTS: Final[frozenset[str]] = frozenset({".ts", ".tsx", ".mdx", ".md", ".mjs"})


@dataclass(frozen=True)
class OptimizationProfile:
    """Category-specific resize ceiling and WebP encoding quality."""

    name: str
    max_edge: int
    quality: int


IMAGE_PROFILES: Final[dict[str, OptimizationProfile]] = {
    "projects": OptimizationProfile(name="projects", max_edge=1920, quality=92),
    "bio": OptimizationProfile(name="bio", max_edge=1280, quality=85),
    "certificates": OptimizationProfile(name="certificates", max_edge=768, quality=86),
    "home": OptimizationProfile(name="home", max_edge=1376, quality=85),
    "avatar": OptimizationProfile(name="avatar", max_edge=1096, quality=85),
}


@dataclass(frozen=True)
class ProcessedFile:
    """Result record for an inspected or converted image file."""

    source: Path
    target: Path
    old_bytes: int
    new_bytes: int
    old_size: tuple[int, int]
    new_size: tuple[int, int]
    status: str


def find_repo_root(start: Path) -> Path:
    """Resolve the repository root containing package.json and public/images."""
    resolved = start.resolve()
    for candidate in (resolved, *resolved.parents):
        if (candidate / "package.json").is_file() and (candidate / "public" / "images").is_dir():
            return candidate
    raise FileNotFoundError(
        f"Could not locate repository root containing package.json and public/images from {start}"
    )


def resolve_category(rel_path: Path) -> OptimizationProfile:
    """Return the strict OptimizationProfile for a path relative to public/images."""
    if not rel_path.parts:
        raise ValueError("Image path must live inside a category subdirectory under public/images")
    category = rel_path.parts[0]
    profile = IMAGE_PROFILES.get(category)
    if profile is None:
        valid = ", ".join(sorted(IMAGE_PROFILES))
        raise ValueError(
            f"Unsupported image category '{category}' for '{rel_path.as_posix()}'. Expected one of: {valid}"
        )
    return profile


def compute_target_size(width: int, height: int, max_edge: int) -> tuple[int, int]:
    """Scale dimensions proportionally so longest edge is <= max_edge without upscaling."""
    if width <= 0 or height <= 0:
        raise ValueError(f"Invalid image dimensions: {width}x{height}")
    longest = max(width, height)
    if longest <= max_edge:
        return width, height
    scale = max_edge / longest
    return max(1, round(width * scale)), max(1, round(height * scale))


def has_alpha_channel(im: Image.Image) -> bool:
    """Return True when the image carries transparency information."""
    if im.mode in ("RGBA", "LA"):
        return True
    if im.mode == "P" and "transparency" in im.info:
        return True
    return False


def to_clean_pixel_image(im: Image.Image, max_edge: int) -> tuple[Image.Image, tuple[int, int]]:
    """Apply EXIF transpose, strip metadata, resize if larger than max_edge, and normalize mode."""
    oriented = ImageOps.exif_transpose(im)
    orig_w, orig_h = oriented.size
    target_w, target_h = compute_target_size(orig_w, orig_h, max_edge)
    if (target_w, target_h) != (orig_w, orig_h):
        oriented = oriented.resize((target_w, target_h), Image.Resampling.LANCZOS)

    pixel_mode = "RGBA" if has_alpha_channel(oriented) else "RGB"
    converted = oriented.convert(pixel_mode)
    clean = Image.frombytes(pixel_mode, converted.size, converted.tobytes())
    return clean, (orig_w, orig_h)


def optimize_single_file(
    src: Path,
    dst: Path,
    profile: OptimizationProfile,
    *,
    force: bool,
    dry_run: bool,
) -> ProcessedFile:
    """Optimize one raster image into dst as WebP without writing any EXIF metadata."""
    if not src.is_file():
        raise FileNotFoundError(f"Source image not found: {src}")

    old_bytes = src.stat().st_size
    with Image.open(src) as opened:
        raw_w, raw_h = opened.size
        exif_data = opened.getexif()
        has_exif = len(exif_data) > 0
        already_webp = src.suffix.lower() == ".webp" and src == dst
        within_bounds = max(raw_w, raw_h) <= profile.max_edge

        if already_webp and within_bounds and not has_exif and not force:
            return ProcessedFile(
                source=src,
                target=dst,
                old_bytes=old_bytes,
                new_bytes=old_bytes,
                old_size=(raw_w, raw_h),
                new_size=(raw_w, raw_h),
                status="skipped (compliant)",
            )

        clean_img, orig_size = to_clean_pixel_image(opened, profile.max_edge)
        new_size = clean_img.size

        if dry_run:
            return ProcessedFile(
                source=src,
                target=dst,
                old_bytes=old_bytes,
                new_bytes=old_bytes,
                old_size=orig_size,
                new_size=new_size,
                status="would-optimize",
            )

        dst.parent.mkdir(parents=True, exist_ok=True)
        tmp_dst = dst.with_suffix(".tmp.webp")
        try:
            clean_img.save(tmp_dst, "WEBP", quality=profile.quality, method=6)
            with Image.open(tmp_dst) as verified:
                verified.verify()
            tmp_dst.replace(dst)
        finally:
            if tmp_dst.exists():
                tmp_dst.unlink()

    new_bytes = dst.stat().st_size
    if new_bytes <= 0:
        raise RuntimeError(f"Encoded empty image at {dst}")

    return ProcessedFile(
        source=src,
        target=dst,
        old_bytes=old_bytes,
        new_bytes=new_bytes,
        old_size=orig_size,
        new_size=new_size,
        status="converted" if src != dst else "recompressed",
    )


def rewrite_web_references(
    repo_root: Path,
    replacements: dict[str, str],
    *,
    dry_run: bool,
) -> list[Path]:
    """Update exact /images/... string references across src/ and content/ files."""
    if not replacements:
        return []

    ordered_pairs = sorted(replacements.items(), key=lambda kv: len(kv[0]), reverse=True)
    updated_files: list[Path] = []
    scan_roots = (repo_root / "src", repo_root / "content", repo_root / "tests")

    for scan_root in scan_roots:
        if not scan_root.exists():
            continue
        for file_path in sorted(scan_root.rglob("*")):
            if not file_path.is_file() or file_path.suffix.lower() not in TEXT_SCAN_EXTS:
                continue
            original = file_path.read_text(encoding="utf-8")
            updated = original
            for old_ref, new_ref in ordered_pairs:
                if old_ref in updated:
                    updated = updated.replace(old_ref, new_ref)
            if updated != original:
                if not dry_run:
                    file_path.write_text(updated, encoding="utf-8")
                updated_files.append(file_path)

    return updated_files


def read_svg_dimensions(svg_path: Path) -> tuple[int, int]:
    """Extract integer width and height from an SVG root viewBox attribute."""
    root = ET.parse(svg_path).getroot()
    view_box = root.attrib.get("viewBox")
    if not view_box:
        raise ValueError(f"SVG file missing viewBox attribute: {svg_path}")
    parts = view_box.replace(",", " ").split()
    if len(parts) != 4:
        raise ValueError(f"Invalid SVG viewBox '{view_box}' in {svg_path}")
    width = round(float(parts[2]))
    height = round(float(parts[3]))
    if width <= 0 or height <= 0:
        raise ValueError(f"Invalid SVG dimensions {width}x{height} in {svg_path}")
    return width, height


def generate_dimensions_manifest(repo_root: Path, *, dry_run: bool) -> Path:
    """Write src/data/image-dimensions.ts containing exact pixel dimensions for all public images."""
    images_root = repo_root / "public" / "images"
    entries: list[tuple[str, int, int]] = []

    for img_path in sorted(images_root.rglob("*"), key=lambda p: p.as_posix()):
        if not img_path.is_file():
            continue
        suffix = img_path.suffix.lower()
        if suffix in SKIP_EXTENSIONS:
            width, height = read_svg_dimensions(img_path)
        elif suffix in RASTER_EXTENSIONS:
            with Image.open(img_path) as opened:
                width, height = opened.size
        else:
            raise ValueError(f"Unsupported image file extension under public/images: {img_path}")
        if width <= 0 or height <= 0:
            raise ValueError(f"Invalid dimensions {width}x{height} for {img_path}")
        web_path = "/" + img_path.relative_to(repo_root / "public").as_posix()
        entries.append((web_path, width, height))

    lines = [
        "/* eslint-disable */",
        "// Auto-generated by scripts/optimize-images.py — do not edit manually.",
        "",
        "export interface ImageDimensions {",
        "  readonly width: number;",
        "  readonly height: number;",
        "}",
        "",
        "export const IMAGE_DIMENSIONS: Readonly<Record<string, ImageDimensions>> = {",
    ]
    for web_path, width, height in entries:
        lines.append(f'  "{web_path}": {{ width: {width}, height: {height} }},')
    lines.extend(
        [
            "};",
            "",
            "/**",
            " * Returns exact stored image dimensions or throws if the asset is missing from",
            " * the build-time manifest (run `python scripts/optimize-images.py`).",
            " */",
            "export function getImageDimensions(src: string): ImageDimensions {",
            "  const dimensions = IMAGE_DIMENSIONS[src];",
            "  if (!dimensions) {",
            "    throw new Error(",
            '      `Missing image dimensions entry for "${src}". Run python scripts/optimize-images.py.`',
            "    );",
            "  }",
            "  return dimensions;",
            "}",
            "",
        ]
    )

    manifest_path = repo_root / "src" / "data" / "image-dimensions.ts"
    if not dry_run:
        manifest_path.write_text("\n".join(lines), encoding="utf-8")
    return manifest_path


def run_batch_optimization(
    repo_root: Path,
    *,
    force: bool,
    dry_run: bool,
) -> None:
    """Optimize all raster images in public/images/, update references, and prune replaced sources."""
    images_root = repo_root / "public" / "images"
    planned_targets: dict[Path, Path] = {}
    tasks: list[tuple[Path, Path, OptimizationProfile]] = []

    for img_path in sorted(images_root.rglob("*")):
        if not img_path.is_file():
            continue
        suffix = img_path.suffix.lower()
        if suffix in SKIP_EXTENSIONS:
            continue
        if suffix not in RASTER_EXTENSIONS:
            raise ValueError(f"Unsupported file under public/images: {img_path}")

        rel_path = img_path.relative_to(images_root)
        profile = resolve_category(rel_path)
        target_path = img_path.with_suffix(".webp")
        if target_path in planned_targets:
            raise ValueError(
                f"Target collision for '{target_path}': both '{planned_targets[target_path]}' and '{img_path}' map to it"
            )
        planned_targets[target_path] = img_path
        tasks.append((img_path, target_path, profile))

    results: list[ProcessedFile] = []
    replacements: dict[str, str] = {}

    for src, dst, profile in tasks:
        result = optimize_single_file(src, dst, profile, force=force, dry_run=dry_run)
        results.append(result)
        if src != dst:
            old_web = "/" + src.relative_to(repo_root / "public").as_posix()
            new_web = "/" + dst.relative_to(repo_root / "public").as_posix()
            replacements[old_web] = new_web

    updated_code_files = rewrite_web_references(repo_root, replacements, dry_run=dry_run)

    removed_sources: list[Path] = []
    if not dry_run:
        for res in results:
            if res.source != res.target and res.target.is_file() and res.source.exists():
                res.source.unlink()
                removed_sources.append(res.source)

    manifest_path = generate_dimensions_manifest(repo_root, dry_run=dry_run)

    total_before = sum(r.old_bytes for r in results)
    total_after = sum(r.new_bytes for r in results)
    for r in results:
        rel_src = r.source.relative_to(repo_root).as_posix()
        rel_dst = r.target.relative_to(repo_root).as_posix()
        print(
            f"[{r.status:19s}] {r.old_size[0]:4d}x{r.old_size[1]:<4d} -> "
            f"{r.new_size[0]:4d}x{r.new_size[1]:<4d} | "
            f"{r.old_bytes / 1024:7.1f}KB -> {r.new_bytes / 1024:7.1f}KB | "
            f"{rel_src}" + (f" -> {rel_dst}" if rel_src != rel_dst else "")
        )

    print(
        f"\nSummary: {len(results)} raster files | "
        f"{total_before / 1024:.1f} KB -> {total_after / 1024:.1f} KB "
        f"(saved {(total_before - total_after) / 1024:.1f} KB)"
    )
    print(f"Updated code/content files: {len(updated_code_files)}")
    for path in updated_code_files:
        print(f"  - {path.relative_to(repo_root).as_posix()}")
    print(f"Removed superseded sources: {len(removed_sources)}")
    print(f"Dimensions manifest: {manifest_path.relative_to(repo_root).as_posix()}")


def run_add_image(
    repo_root: Path,
    input_path: Path,
    category: str,
    subdir: str | None,
    name: str | None,
    *,
    dry_run: bool,
) -> None:
    """Ingest and optimize a single external image into public/images/<category>/..."""
    profile = IMAGE_PROFILES.get(category)
    if profile is None:
        valid = ", ".join(sorted(IMAGE_PROFILES))
        raise ValueError(f"Unknown --category '{category}'. Expected one of: {valid}")

    src = input_path.resolve()
    if not src.is_file():
        raise FileNotFoundError(f"Input image does not exist: {src}")
    if src.suffix.lower() not in RASTER_EXTENSIONS:
        raise ValueError(f"Input image '{src}' has unsupported extension '{src.suffix}'")

    target_dir = repo_root / "public" / "images" / category
    if subdir:
        cleaned_sub = Path(subdir)
        if cleaned_sub.is_absolute() or ".." in cleaned_sub.parts:
            raise ValueError(f"Invalid --subdir value: {subdir}")
        target_dir = target_dir / cleaned_sub

    stem = Path(name).stem if name else src.stem
    dst = target_dir / f"{stem}.webp"

    result = optimize_single_file(src, dst, profile, force=True, dry_run=dry_run)
    manifest_path = generate_dimensions_manifest(repo_root, dry_run=dry_run)
    web_path = "/" + dst.relative_to(repo_root / "public").as_posix()
    print(
        f"[{result.status}] {result.old_size[0]}x{result.old_size[1]} -> "
        f"{result.new_size[0]}x{result.new_size[1]} | "
        f"{result.old_bytes / 1024:.1f}KB -> {result.new_bytes / 1024:.1f}KB | "
        f"{web_path}"
    )
    print(f"Dimensions manifest: {manifest_path.relative_to(repo_root).as_posix()}")


def build_parser() -> argparse.ArgumentParser:
    """Configure CLI arguments for batch optimization or single-file ingestion."""
    parser = argparse.ArgumentParser(
        description="Optimize portfolio images to WebP, strip EXIF, and sync TypeScript dimensions."
    )
    parser.add_argument(
        "--add",
        type=Path,
        help="Optimize and import a single future image into public/images/<category>/.",
    )
    parser.add_argument(
        "--category",
        choices=sorted(IMAGE_PROFILES.keys()),
        help="Target image category profile when using --add.",
    )
    parser.add_argument(
        "--subdir",
        type=str,
        default=None,
        help="Optional subdirectory inside public/images/<category>/ when using --add.",
    )
    parser.add_argument(
        "--name",
        type=str,
        default=None,
        help="Optional output filename stem (without extension) when using --add.",
    )
    parser.add_argument(
        "--force",
        action="store_true",
        help="Re-encode existing compliant WebP files during batch run.",
    )
    parser.add_argument(
        "--dry-run",
        action="store_true",
        help="Report planned actions without modifying any files.",
    )
    return parser


def main() -> int:
    """CLI entrypoint."""
    parser = build_parser()
    args = parser.parse_args()
    repo_root = find_repo_root(Path(__file__).parent)

    if args.add is not None:
        if args.category is None:
            parser.error("--category is required when using --add")
        run_add_image(
            repo_root,
            args.add,
            args.category,
            args.subdir,
            args.name,
            dry_run=args.dry_run,
        )
        return 0

    run_batch_optimization(repo_root, force=args.force, dry_run=args.dry_run)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
