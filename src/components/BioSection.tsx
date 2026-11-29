"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { profile } from "@/data/profile";

interface GalleryItem {
  readonly src: string;
  readonly alt: string;
  readonly caption: string;
  readonly objectPosition?: string;
}

function BioPair({ items }: { readonly items: readonly [GalleryItem, GalleryItem] }) {
  return (
    <div className="bio-gallery">
      {items.map((item) => (
        <figure key={item.src} className="bio-gallery-item">
          <div className="bio-gallery-frame">
            <Image
              src={item.src}
              alt={item.alt}
              fill
              sizes="(max-width: 640px) 100vw, 270px"
              className="object-cover"
              style={
                item.objectPosition
                  ? { objectPosition: item.objectPosition }
                  : undefined
              }
            />
          </div>
          <figcaption className="bio-gallery-caption">{item.caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}

export function BioSection() {
  const [mode, setMode] = useState<"default" | "long">("default");

  return (
    <section className="bio-section" aria-label="Biography">
      <div className="bio-toggle">
        <span>Bio</span>
        <div className="bio-toggle-options" role="group" aria-label="Bio length">
          <button
            type="button"
            aria-controls="bio-content"
            aria-pressed={mode === "default"}
            onClick={() => setMode("default")}
          >
            Default
          </button>
          <button
            type="button"
            aria-controls="bio-content"
            aria-pressed={mode === "long"}
            onClick={() => setMode("long")}
          >
            Long
          </button>
        </div>
      </div>

      <div id="bio-content">
        {mode === "default" ? (
          <>
            <p className="content-paragraph">
              I’m a backend-focused full-stack engineer studying Software Engineering
              at AASTU (
              <Link href="/certificates" className="content-link">
                3.96 GPA
              </Link>
              ), shipping production systems across e-learning, healthcare, and AI. I
              build reliable services with Python (
              <Link
                href="/notes/django-fastapi-architecture"
                className="content-link"
              >
                Django, DRF, FastAPI
              </Link>
              ), Docker, PostgreSQL, and{" "}
              <Link href="/notes/ai-coding-agents" className="content-link">
                AI-agent workflows
              </Link>
              —from{" "}
              <Link href="/projects/studyverse" className="content-link">
                StudyVerse
              </Link>{" "}
              to{" "}
              <Link href="/projects/bunavision" className="content-link">
                BunaVision
              </Link>
              , a Top-5 AWS Hackathon finalist.
            </p>
            <p className="content-paragraph">
              My focus is turning complex backend requirements—real-time systems,
              clean APIs, and applied AI—into fast, dependable software that solves
              real economic problems. Explore my{" "}
              <Link href="/projects" className="content-link">
                projects
              </Link>
              ,{" "}
              <Link href="/certificates" className="content-link">
                certificates
              </Link>
              , or{" "}
              <a
                href={profile.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="content-link"
              >
                CV
              </a>
              —and{" "}
              <a href={`mailto:${profile.email}`} className="content-link">
                reach out
              </a>{" "}
              if you’re hiring an intern or need a backend engineer for your next
              build.
            </p>
          </>
        ) : (
          <>
            <p className="content-paragraph">
              I grew up in Debre Birhan, in Ethiopia’s Amhara highlands, taking
              apart small electronics just to see how things worked inside. Long
              before I wrote a line of code, I loved building motors from dynamos,
              wiring batteries and lights, and repairing everyday hardware by hand.
            </p>

            <BioPair
              items={[
                {
                  src: "/images/bio/childhood-10yo.webp",
                  alt: "Worku Wondoson at age 10 in Debre Birhan",
                  caption: "At ten years old in Debre Birhan.",
                  objectPosition: "50% 25%",
                },
                {
                  src: "/images/placeholders/early-tinkering.svg",
                  alt: "Placeholder for early electronics and dynamo tinkering",
                  caption: "Dynamo motors & early electronics experiments.",
                },
              ]}
            />

            <p className="content-paragraph">
              My path went from Addis Ketema Primary School (grades 1–8) to Debre
              Birhan General Secondary School (9–10) and Hailemariam Mamo Secondary
              School (11–12). In Grade 12, my brother Ermiyas—an architecture student
              who loves design and systems—introduced me to Software Engineering. That
              one conversation pulled me in completely.
            </p>

            <BioPair
              items={[
                {
                  src: "/images/bio/brother-erimiyas.webp",
                  alt: "Worku's brother Ermiyas surrounded by architectural models and drawings",
                  caption:
                    "My brother Ermiyas, who introduced me to Software Engineering.",
                },
                {
                  src: "/images/placeholders/highschool-study.svg",
                  alt: "Placeholder for Debre Birhan national exam preparation",
                  caption: "Hailemariam Mamo Secondary School & national exam prep.",
                },
              ]}
            />

            <p className="content-paragraph">
              On the national university entrance exam, I scored 510 out of 600—placing
              in the top 1,000 range out of more than 400,000 students nationwide and
              among fewer than 15 students across all government secondary schools in
              Debre Birhan to pass 500. The Amhara Region Education Bureau invited us
              to Bahir Dar to receive our regional recognition award alongside our
              families. My father Yosef and mother Amelework stood behind every step of
              that journey.
            </p>

            <BioPair
              items={[
                {
                  src: "/images/bio/g12-award-parents.webp",
                  alt: "Worku with father Yosef and mother Amelework at the Grade 12 award ceremony",
                  caption: "With my father Yosef and mother Amelework at the G12 award.",
                },
                {
                  src: "/images/bio/flight-bahir-dar.webp",
                  alt: "Flight to Bahir Dar for the Amhara Region academic recognition ceremony",
                  caption: "Flying to Bahir Dar for the regional honors ceremony.",
                },
              ]}
            />

            <p className="content-paragraph">
              Before university classes settled into full speed, I spent time working
              hands-on at construction sites in 2024. Carrying materials and finishing
              walls alongside a crew gave me a permanent respect for disciplined,
              physical execution—and confirmed that whatever I built in software later
              had to be just as solid.
            </p>

            <BioPair
              items={[
                {
                  src: "/images/bio/construction-2024.webp",
                  alt: "Worku working on a construction site in 2024 wearing hard hat and gloves",
                  caption: "On site in 2024 before starting at AASTU.",
                },
                {
                  src: "/images/bio/constractionceramic.webp",
                  alt: "Worku with peers in front of an Ethiopian Airlines aircraft before starting university",
                  caption: "With peers beside the plane before starting at AASTU.",
                },
              ]}
            />

            <p className="content-paragraph">
              At Addis Ababa Science and Technology University (AASTU), I earned a{" "}
              <Link href="/certificates" className="content-link">
                3.96 / 4.00 GPA
              </Link>{" "}
              across both freshman semesters to secure my spot in Software
              Engineering. My first programming language was Python, learned{" "}
              <Link
                href="/blogs/from-manual-debugging-to-agents"
                className="content-link"
              >
                before I relied on AI tools
              </Link>
              : reading every traceback by hand, studying{" "}
              <em>Django 5 by Example</em> by Antonio Melé, completing{" "}
              <Link href="/certificates" className="content-link">
                O’Reilly architecture and backend courses
              </Link>
              , and feeling that unmistakable rush when a stubborn bug finally
              resolves and the system runs clean.
            </p>

            <BioPair
              items={[
                {
                  src: "/images/bio/aastu-freshman-sec18.webp",
                  alt: "AASTU Freshman Section 18 classmates",
                  caption: "Freshman Section 18 at AASTU in Addis Ababa.",
                },
                {
                  src: "/images/certificates/gpa-certificate.svg",
                  alt: "AASTU 3.96 GPA academic record placeholder",
                  caption: "Freshman 3.96 / 4.00 GPA across both semesters at AASTU.",
                },
              ]}
            />

            <p className="content-paragraph">
              In 2026, I joined the{" "}
              <Link href="/notes/insa-summer-camp" className="content-link">
                INSA 5th Round Cyber Talent Summer Camp
              </Link>
              —an intense environment built on 6:00 AM workouts, strict project-based
              deadlines, psychology and self-awareness sessions, public idea-battle
              debates, and weeks exceeding 92 focused hours. One 21-day assignment
              required writing daily reflections with our non-dominant left hand;
              comparing day one to day twenty-one proved how steady daily effort
              compounds even when progress feels invisible. Technically, I owned the
              entire backend of{" "}
              <Link href="/projects/medfinder" className="content-link">
                MedFinder
              </Link>{" "}
              there (DRF, PostGIS, Channels WebSockets, Celery, Docker).
            </p>

            <BioPair
              items={[
                {
                  src: "/images/bio/insa/insa-security-banner.webp",
                  alt: "Worku at the INSA 5th Round Cyber Talent Summer Camp next to Security Systems banner",
                  caption: "INSA 5th Round Cyber Talent Summer Camp (2026).",
                },
                {
                  src: "/images/bio/insa/insa-camp-peers.webp",
                  alt: "Worku with peers at the INSA Cyber Talent Summer Camp",
                  caption: "Collaborating with camp teammates and dormmates.",
                },
              ]}
            />

            <p className="content-paragraph">
              Later in October 2026, my team of five competed in the AWS Student
              Builder Group AASTU Hackathon with{" "}
              <Link href="/projects/bunavision" className="content-link">
                BunaVision
              </Link>
              , placing Top 5 out of more than 50 teams (
              <Link
                href="/blogs/bunavision-architecture-and-pitch"
                className="content-link"
              >
                read the full story
              </Link>
              ). Building a clean FastAPI + S3 + YOLOv8 + Gemini pipeline taught me an
              equally important lesson on stage: great engineering is never
              self-explanatory—you have to articulate both the user workflow and the
              economic impact so judges and customers feel why it matters.
            </p>

            <BioPair
              items={[
                {
                  src: "/images/bio/aws-hackathon-slide1.webp",
                  alt: "Worku pitching BunaVision on stage explaining Ethiopia's coffee inspection bottleneck",
                  caption: "Presenting the coffee-sector inspection bottleneck.",
                },
                {
                  src: "/images/bio/aws-hackathon-slide2.webp",
                  alt: "Worku presenting BunaVision AI-Powered Green Coffee Quality Pre-Assessment title slide",
                  caption: "Top 5 finalist pitch at AWS SBG AASTU 2026 Hackathon.",
                },
              ]}
            />

            <p className="content-paragraph">
              Today, I ship full-stack platforms like{" "}
              <Link href="/projects/studyverse" className="content-link">
                StudyVerse
              </Link>
              ,{" "}
              <Link href="/projects/48-laws-reader" className="content-link">
                48ቱ የሥልጣን ሕጎች
              </Link>
              ,{" "}
              <Link href="/projects/my-shop" className="content-link">
                My Shop
              </Link>
              , and{" "}
              <Link href="/projects/gold-blog" className="content-link">
                Gold Blog
              </Link>
              , share daily engineering internals on{" "}
              <a
                href={profile.links.telegramChannel}
                target="_blank"
                rel="noopener noreferrer"
                className="content-link"
              >
                Kernel2Cloud
              </a>
              , and work fluently with{" "}
              <Link href="/notes/ai-coding-agents" className="content-link">
                AI coding agents
              </Link>
              —combining backend rigor with high-leverage iteration for internships
              and freelance engineering builds.
            </p>
          </>
        )}
      </div>
    </section>
  );
}
