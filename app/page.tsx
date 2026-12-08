"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { GitHubCalendar } from "react-github-calendar";
import "react-activity-calendar/tooltips.css";
import { ArrowUpRight, Download, Mail, Github, Linkedin, Code2, MapPin, Check } from "lucide-react";
import {
  personalInfo,
  hero,
  apps,
  experience,
  projects,
  techStack,
  achievements,
  education,
  socialLinks,
  githubUsername,
  type Platform,
} from "@/data/resume-config";

const platformColor: Record<Platform, string> = {
  iOS: "var(--p-ios)",
  Android: "var(--p-android)",
  macOS: "var(--p-mac)",
  Windows: "var(--p-win)",
  Desktop: "var(--p-mac)",
  Web: "var(--p-web)",
};

const deployTargets: Platform[] = ["iOS", "Android", "macOS", "Windows"];

const socialIcon: Record<string, React.ReactNode> = {
  GitHub: <Github className="size-4" aria-hidden />,
  LinkedIn: <Linkedin className="size-4" aria-hidden />,
  LeetCode: <Code2 className="size-4" aria-hidden />,
};

/* ---------------------------------- Nav ---------------------------------- */

function Nav() {
  const links = [
    { href: "#apps", label: "Apps" },
    { href: "#experience", label: "Experience" },
    { href: "#projects", label: "Projects" },
    { href: "#contact", label: "Contact" },
  ];
  return (
    <header className="nav">
      <div className="wrap nav-inner">
        <a href="#top" className="nav-mark" aria-label="Abhishek Nigam, back to top">
          AN
        </a>
        <nav aria-label="Sections" className="nav-links">
          {links.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
        <a href={personalInfo.resume} target="_blank" rel="noreferrer" className="btn btn-small">
          Resume
        </a>
      </div>
    </header>
  );
}

/* --------------------------------- Hero ---------------------------------- */

function DeployTicker({ step }: { step: number }) {
  return (
    <ul className="ticker" aria-label="Release targets">
      {deployTargets.map((p, i) => {
        const done = i < step;
        return (
          <li key={p} className={done ? "is-done" : ""} style={{ ["--c" as string]: platformColor[p] }}>
            <span className="ticker-dot" aria-hidden>
              {done ? <Check className="size-3" /> : null}
            </span>
            {p}
          </li>
        );
      })}
    </ul>
  );
}

function PhoneMock({ show }: { show: boolean }) {
  return (
    <motion.div
      className="phone"
      initial={false}
      animate={show ? { opacity: 1, y: 0, rotate: -4 } : { opacity: 0, y: 40, rotate: -4 }}
      transition={{ type: "spring", stiffness: 120, damping: 18 }}
      aria-hidden
    >
      <div className="phone-notch" />
      <div className="phone-screen">
        <p className="mock-app">skyNote</p>
        <p className="mock-title">Care team stand-up</p>
        <div className="wave">
          {Array.from({ length: 22 }).map((_, i) => (
            <span key={i} style={{ animationDelay: `${(i % 7) * 0.12}s`, height: `${30 + ((i * 37) % 60)}%` }} />
          ))}
        </div>
        <p className="mock-timer">00:12:48</p>
        <div className="rec-btn" />
      </div>
    </motion.div>
  );
}

function DesktopMock({ show }: { show: boolean }) {
  return (
    <motion.div
      className="desk"
      initial={false}
      animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ type: "spring", stiffness: 110, damping: 20 }}
      aria-hidden
    >
      <div className="desk-bar">
        <i />
        <i />
        <i />
        <span>skyNote</span>
      </div>
      <div className="desk-body">
        <div className="desk-side">
          <b />
          <b />
          <b />
          <b />
        </div>
        <div className="desk-main">
          <p className="desk-h">Summary</p>
          <span className="line w90" />
          <span className="line w70" />
          <p className="desk-h">Action items</p>
          <span className="line w80 check" />
          <span className="line w60 check" />
          <span className="line w75 check" />
        </div>
      </div>
    </motion.div>
  );
}

function Hero() {
  const reduce = useReducedMotion();
  const [step, setStep] = useState(reduce ? deployTargets.length : 0);

  useEffect(() => {
    if (reduce) {
      setStep(deployTargets.length);
      return;
    }
    const timers = deployTargets.map((_, i) => setTimeout(() => setStep(i + 1), 500 + i * 550));
    return () => timers.forEach(clearTimeout);
  }, [reduce]);

  return (
    <section id="top" className="hero wrap">
      <div className="hero-copy">
        <div className="hero-id">
          <Image
            src={personalInfo.profileImage}
            alt={personalInfo.profileName}
            width={56}
            height={56}
            priority
            className="avatar"
          />
          <div>
            <p className="hero-name">{personalInfo.profileName}</p>
            <p className="hero-role">
              {personalInfo.role}
              <span className="sep" aria-hidden>
                /
              </span>
              <MapPin className="size-3.5 inline -mt-0.5" aria-hidden /> {personalInfo.location}
            </p>
          </div>
        </div>
        <h1 className="hero-title">{hero.headline}</h1>
        <p className="hero-summary">{hero.summary}</p>
        <div className="hero-ctas">
          <a href={personalInfo.resume} target="_blank" rel="noreferrer" className="btn">
            <Download className="size-4" aria-hidden /> Download resume
          </a>
          <a href={`mailto:${personalInfo.email}`} className="btn btn-ghost">
            <Mail className="size-4" aria-hidden /> Email me
          </a>
        </div>
      </div>

      <div className="hero-stage">
        <div className="stage-glow" aria-hidden />
        <DesktopMock show={step >= 3} />
        <PhoneMock show={step >= 1} />
        <DeployTicker step={step} />
      </div>

      <dl className="proof">
        {hero.proof.map((p) => (
          <div key={p.label}>
            <dt>{p.label}</dt>
            <dd>{p.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/* --------------------------------- Apps ---------------------------------- */

function PlatformChip({ name, link }: { name: Platform; link?: string }) {
  const style = { ["--c" as string]: platformColor[name] };
  if (link) {
    return (
      <a href={link} target="_blank" rel="noreferrer" className="chip chip-link" style={style}>
        {name}
        <ArrowUpRight className="size-3" aria-hidden />
      </a>
    );
  }
  return (
    <span className="chip" style={style}>
      {name}
    </span>
  );
}

function Apps() {
  const [featured, ...rest] = apps;
  return (
    <section id="apps" className="section wrap">
      <h2 className="h2">Apps I&apos;ve shipped</h2>
      <p className="lede">Built end to end at Skypoint, from the first commit to the store listing.</p>

      <article className="app-feature">
        <div>
          <div className="app-head">
            <h3>{featured.name}</h3>
            <span className="status status-live">{featured.status}</span>
          </div>
          <p className="app-tag">{featured.tagline}</p>
          <p className="app-role">{featured.role}</p>
          <div className="chips">
            {featured.platforms.map((p) => (
              <PlatformChip key={p.name} {...p} />
            ))}
          </div>
        </div>
        {featured.stat ? (
          <p className="app-stat">
            <span>{featured.stat.split(" ")[0]}</span>
            {featured.stat.split(" ").slice(1).join(" ")}
          </p>
        ) : null}
      </article>

      <div className="app-list">
        {rest.map((a) => (
          <article key={a.name} className="app-row">
            <div className="app-head">
              <h3>{a.name}</h3>
              <span className={`status ${a.status === "Live" ? "status-live" : a.status === "In progress" ? "status-wip" : ""}`}>
                {a.status}
              </span>
            </div>
            <p className="app-tag">{a.tagline}</p>
            <p className="app-role">{a.role}</p>
            <div className="chips">
              {a.platforms.map((p) => (
                <PlatformChip key={p.name} {...p} />
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------ Experience ------------------------------- */

function Experience() {
  return (
    <section id="experience" className="section wrap">
      <h2 className="h2">Experience</h2>
      <ol className="timeline">
        {experience.map((e) => (
          <li key={e.company} className="tl-item">
            <div className="tl-when">
              <p>
                {e.startDate} – {e.endDate}
              </p>
              <p className="muted">{e.location}</p>
            </div>
            <div className="tl-body">
              <h3>
                {e.position}
                <span className="at"> at </span>
                <a href={e.companyWebsite} target="_blank" rel="noreferrer">
                  {e.company}
                </a>
              </h3>
              <ul className="tl-points">
                {e.achievements.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
              <p className="tl-stack">{e.stack.join(", ")}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ------------------------------- Projects -------------------------------- */

function Projects() {
  return (
    <section id="projects" className="section wrap">
      <h2 className="h2">Side projects</h2>
      <div className="projects">
        {projects.map((p) => (
          <article key={p.name} className="project">
            <div className="project-img">
              <Image src={p.image} alt={`${p.name} screenshot`} fill sizes="(max-width: 768px) 100vw, 50vw" />
            </div>
            <h3>{p.name}</h3>
            <p>{p.description}</p>
            <p className="tl-stack">{p.tools.map((t) => t.name).join(", ")}</p>
            {p.website || p.github ? (
              <div className="project-links">
                {p.website ? (
                  <a href={p.website} target="_blank" rel="noreferrer">
                    Live site <ArrowUpRight className="size-3.5" aria-hidden />
                  </a>
                ) : null}
                {p.github ? (
                  <a href={p.github} target="_blank" rel="noreferrer">
                    Source code <ArrowUpRight className="size-3.5" aria-hidden />
                  </a>
                ) : null}
              </div>
            ) : null}
          </article>
        ))}
      </div>
    </section>
  );
}

/* -------------------------------- Toolbox -------------------------------- */

function Toolbox() {
  return (
    <section className="section wrap">
      <h2 className="h2">What I work with</h2>
      <div className="toolbox">
        {techStack.map((group) => (
          <div key={group.category} className="tool-row">
            <h3>{group.category}</h3>
            <ul>
              {group.items.map((t) => (
                <li key={t.name}>{t.name}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------ Recognition ------------------------------ */

function Recognition() {
  return (
    <section className="section wrap two-col">
      <div>
        <h2 className="h2">Recognition</h2>
        <ul className="recog">
          {achievements.map((a) => (
            <li key={a.title}>
              <a href={a.link} target="_blank" rel="noreferrer">
                <h3>
                  {a.title} <ArrowUpRight className="size-3.5 inline" aria-hidden />
                </h3>
                <p>{a.detail}</p>
                <p className="muted">{a.subDetail}</p>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h2 className="h2">Education</h2>
        <ul className="recog">
          {education.map((e) => (
            <li key={e.school}>
              <div>
                <h3>{e.school}</h3>
                <p>{e.degree}</p>
                <p className="muted">
                  {e.years}, {e.grade}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* -------------------------------- GitHub --------------------------------- */

function GitHubActivity() {
  return (
    <section className="section wrap">
      <h2 className="h2">Code activity</h2>
      <div className="calendar">
        <GitHubCalendar
          username={githubUsername}
          colorScheme="dark"
          blockSize={11}
          blockMargin={3}
          errorMessage="GitHub activity couldn't load right now. See it on github.com/Aryan972."
          theme={{ dark: ["#1b2340", "#1f5a4c", "#2b8c72", "#47c49d", "#7cf2c9"] }}
        />
      </div>
    </section>
  );
}

/* -------------------------------- Contact -------------------------------- */

function Contact() {
  return (
    <section id="contact" className="contact wrap">
      <h2 className="contact-title">Building something across mobile, desktop and web? Let&apos;s talk.</h2>
      <a href={`mailto:${personalInfo.email}`} className="contact-mail">
        {personalInfo.email}
      </a>
      <div className="contact-links">
        {socialLinks.map((s) => (
          <a key={s.name} href={s.link} target="_blank" rel="noreferrer">
            {socialIcon[s.name]} {s.name}
          </a>
        ))}
        <a href={personalInfo.resume} target="_blank" rel="noreferrer">
          <Download className="size-4" aria-hidden /> Resume
        </a>
      </div>
      <p className="foot">
        © {personalInfo.currentYear} {personalInfo.profileName}
      </p>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <a href="#apps" className="skip">
        Skip to content
      </a>
      <Nav />
      <main>
        <Hero />
        <Apps />
        <Experience />
        <Projects />
        <Toolbox />
        <Recognition />
        <GitHubActivity />
        <Contact />
      </main>
    </>
  );
}
