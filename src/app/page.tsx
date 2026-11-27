import Link from "next/link";
import { BioSection } from "@/components/BioSection";
import { JourneyIllustration } from "@/components/JourneyIllustration";
import { SiteFooter } from "@/components/SiteFooter";
import { ThemeToggle } from "@/components/ThemeToggle";
import { profile } from "@/data/profile";
import { getAllEntries } from "@/lib/mdx";

export default function HomePage() {
  const notes = getAllEntries("notes");
  const blogs = getAllEntries("blogs");

  return (
    <div className="home-layout">
      <div className="home-copy">
        <div className="site-header-row">
          <h1 className="site-title">
            <a
              href={profile.links.x}
              target="_blank"
              rel="noopener noreferrer"
              className="site-title-link"
            >
              <span className="site-title-at">@</span>
              <span className="site-title-handle">{profile.handle}</span>
            </a>
          </h1>
          <ThemeToggle />
        </div>

        <BioSection />

        <div className="writing-index">
          <section aria-labelledby="notes-heading">
            <h2 id="notes-heading" className="section-heading">
              Notes
            </h2>
            <ul className="notes-list">
              <li>
                <Link href="/projects">Projects</Link>
              </li>
              <li>
                <Link href="/certificates">Certificates &amp; Awards</Link>
              </li>
              {notes.map((note) => (
                <li key={note.slug}>
                  <Link href={`/notes/${note.slug}`}>{note.title}</Link>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="blogs-heading">
            <h2 id="blogs-heading" className="section-heading">
              Blogs
            </h2>
            <div className="blogs-list">
              {blogs.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blogs/${post.slug}`}
                  className="blog-row"
                >
                  <span>{post.title}</span>
                  <time dateTime={post.isoDate}>{post.date}</time>
                </Link>
              ))}
            </div>
          </section>
        </div>

        <SiteFooter />
      </div>

      <aside className="home-visual" aria-label="Journey illustration">
        <JourneyIllustration />
      </aside>
    </div>
  );
}
