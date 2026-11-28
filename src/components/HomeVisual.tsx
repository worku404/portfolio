import Image from "next/image";

export function HomeVisual() {
  return (
    <figure className="home-painting" aria-label="Addis Ababa skyline at dusk">
      <Image
        src="/images/home/addis-ababa.webp"
        alt="Addis Ababa skyline at sunset"
        width={768}
        height={1376}
        priority
        sizes="(min-width: 960px) 500px, 0px"
      />
    </figure>
  );
}
