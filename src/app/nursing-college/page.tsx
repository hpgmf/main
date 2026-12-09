import { SubmissionForm } from "@/components/forms/submission-form";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, BookOpen, GraduationCap, MapPin, HeartPulse, UsersRound, BriefcaseBusiness } from "lucide-react";

export const metadata: Metadata = {
  title: "H.P. Ghosh Nursing College, Nimta, Kolkata",
  description: "Explore the proposed H.P. Ghosh Nursing College, its B.Sc. Nursing and GNM programmes, hospital-to-campus integration and academic objectives.",
};

const programmes = [
  { title: "B.Sc. Nursing", type: "Degree programme", name: "Bachelor of Science in Nursing", description: "Develop graduate nurses equipped with strong scientific foundations, critical thinking, clinical leadership and research acumen, in alignment with applicable Indian Nursing Council (INC), West Bengal Nursing Council (WBNC) and West Bengal University of Health Sciences (WBUHS) norms.", points: ["Scientific foundations and critical thinking", "Clinical leadership and evidence-informed practice", "Research acumen and professional development"], icon: GraduationCap },
  { title: "GNM", type: "Diploma programme", name: "General Nursing and Midwifery", description: "Train practice-ready bedside nurses and midwives capable of delivering essential preventive, promotive, curative and rehabilitative care across primary, secondary and tertiary healthcare settings.", points: ["Bedside nursing and midwifery", "Preventive and promotive healthcare", "Curative and rehabilitative care"], icon: BookOpen },
];
const clinicalAreas = ["Critical care", "Neurosciences", "Surgical units", "Advanced diagnostics"];
const regulators = [
  { acronym: "INC", title: "Indian Nursing Council" },
  { acronym: "WBNC", title: "West Bengal Nursing Council" },
  { acronym: "WBUHS", title: "West Bengal University of Health Sciences" },
];

const nursingCards = [
  {
    number: "01",
    title: "B.Sc. Nursing",
    fullName: "Bachelor of Science in Nursing",
    tagline: "Care Today. A Healthier Tomorrow.",
    description:
      "A professional nursing programme focused on developing clinical knowledge, practical skills, compassionate care and confidence across healthcare settings.",
    image: "/home/nursing.webp",
    href: "#bsc-nursing",
    icon: HeartPulse,
    features: [
      {
        icon: HeartPulse,
        label: "Patient Care",
      },
      {
        icon: UsersRound,
        label: "Practical Learning",
      },
    ],
  },
  {
    number: "02",
    title: "GNM",
    fullName: "General Nursing and Midwifery",
    tagline: "Skills for Compassionate Care.",
    description: "A diploma programme focused on bedside nursing, midwifery and essential healthcare across clinical settings.",
    image: "/home/nursing.webp",
    href: "#gnm",
    icon: BookOpen,
    features: [
      { icon: HeartPulse, label: "Bedside Nursing" },
      { icon: UsersRound, label: "Midwifery" },
    ],
  },
];

function ProgramCard({
  program,
}: {
  program: (typeof nursingCards)[number];
}) {
  const ProgramIcon = program.icon;

  return (
    <article
      className="
        group
        relative
        h-[510px]
        overflow-hidden
        rounded-[26px]
        bg-navy
        shadow-[0_18px_50px_rgba(23,40,92,0.18)]
        transition-all
        duration-500
        sm:h-[530px]
        sm:rounded-[30px]
        lg:h-[540px]
        lg:hover:-translate-y-1
        lg:hover:shadow-[0_30px_70px_rgba(23,40,92,0.22)]
      "
    >
      {/* =====================================================
          IMAGE
      ===================================================== */}

      <Image
        src={program.image}
        alt=""
        fill
        sizes="(max-width: 1024px) 90vw, 50vw"
        className="
          object-cover
          transition-transform
          duration-[900ms]
          ease-out
          lg:group-hover:scale-[1.04]
        "
      />

      {/* Base tint */}
      <div className="absolute inset-0 bg-navy/15" />

      {/* Desktop side gradient */}
      <div
        className="
          absolute
          inset-0
          hidden
          bg-gradient-to-r
          from-[#101F4D]/95
          via-[#17285C]/75
          to-[#17285C]/10
          lg:block
        "
      />

      {/* Mobile gradient */}
      <div
        className="
          absolute
          inset-0
          bg-gradient-to-t
          from-[#091638]/95
          via-[#17285C]/45
          to-black/5
          lg:hidden
        "
      />

      {/* Desktop bottom depth */}
      <div
        className="
          absolute
          inset-0
          hidden
          bg-gradient-to-t
          from-[#0B173D]/90
          via-transparent
          to-transparent
          lg:block
        "
      />

      {/* =====================================================
          TOP BAR
      ===================================================== */}

      <div className="absolute left-5 right-5 top-5 z-10 flex items-center justify-between sm:left-7 sm:right-7 sm:top-7">
        <div
          className="
            flex
            size-11
            items-center
            justify-center
            rounded-xl
            border
            border-white/20
            bg-black/10
            text-white
            shadow-[0_8px_24px_rgba(0,0,0,0.12)]
            backdrop-blur-md
            sm:size-12
            sm:rounded-2xl
          "
        >
          <ProgramIcon className="size-5 stroke-[1.5]" />
        </div>

        <span
          className="
            rounded-full
            border
            border-white/20
            bg-black/10
            px-3
            py-1.5
            text-[10px]
            font-semibold
            tracking-[0.18em]
            text-white/80
            backdrop-blur-md
          "
        >
          {program.number}
        </span>
      </div>

      {/* =====================================================
          CONTENT
      ===================================================== */}

      <div className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-7 lg:p-8">
        <div className="max-w-[500px]">
          {/* Full course name */}

          <p className="max-w-[300px] text-[9px] font-semibold uppercase leading-4 tracking-[0.13em] text-white/60 sm:text-[10px] lg:text-[11px]">
            {program.fullName}
          </p>

          {/* Course */}

          <h3 className="mt-2 text-[30px] font-semibold leading-[1.05] tracking-[-0.035em] text-white sm:text-[36px] lg:text-[40px]">
            {program.title}
          </h3>

          {/* Tagline */}

          <div className="mt-3 flex items-center gap-2">
            <span className="h-px w-6 shrink-0 bg-red" />

            <p className="text-xs font-semibold text-white/90 sm:text-sm">
              {program.tagline}
            </p>
          </div>

          {/* Description */}

          <p className="mt-4 line-clamp-3 max-w-[470px] text-[12px] leading-6 text-white/70 sm:text-sm sm:leading-7 lg:line-clamp-none">
            {program.description}
          </p>

          {/* Features */}

          <div className="mt-4 flex flex-wrap gap-2 sm:mt-5">
            {program.features.map((feature) => {
              const FeatureIcon = feature.icon;

              return (
                <div
                  key={feature.label}
                  className="
                    inline-flex
                    items-center
                    gap-1.5
                    rounded-full
                    border
                    border-white/15
                    bg-white/10
                    px-2.5
                    py-1.5
                    text-[9px]
                    font-medium
                    text-white/90
                    backdrop-blur-md
                    sm:gap-2
                    sm:px-3
                    sm:py-2
                    sm:text-[11px]
                  "
                >
                  <FeatureIcon className="size-3 stroke-[1.5] sm:size-3.5" />

                  {feature.label}
                </div>
              );
            })}
          </div>

          {/* CTA */}

          <div className="mt-5 border-t border-white/15 pt-4 sm:mt-6 sm:pt-5">
            <Link
              href={program.href}
              className="
                group/link
                inline-flex
                items-center
                gap-3
                text-sm
                font-semibold
                text-white
              "
            >
              Explore Programme

              <span
                className="
                  flex
                  size-9
                  items-center
                  justify-center
                  rounded-full
                  bg-white
                  text-navy
                  transition-all
                  duration-300
                  group-hover/link:bg-red
                  group-hover/link:text-white
                "
              >
                <ArrowRight className="size-4 stroke-[1.5] transition-transform duration-300 group-hover/link:translate-x-0.5" />
              </span>
            </Link>
          </div>
        </div>
      </div>

      {/* Hover detail */}

      <div
        aria-hidden="true"
        className="
          absolute
          bottom-0
          left-0
          z-20
          h-[3px]
          w-0
          bg-red
          transition-all
          duration-500
          lg:group-hover:w-full
        "
      />
    </article>
  );
}

function SectionLabel({ number, children }: { number: string; children: React.ReactNode }) {
  return <p className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-navy/60"><span className="text-red">{number}</span><span className="h-px w-8 bg-red" />{children}</p>;
}

export default function NursingCollegePage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="bg-navy px-5 py-2 text-center text-xs text-white/90">H P Ghosh Memorial Foundation · Nursing Education</div>
      <header className="sticky top-0 z-50 border-b border-border bg-white/95 shadow-[0_8px_30px_rgba(23,40,92,0.04)] backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-3 px-5 py-3 sm:px-8 lg:px-10">
          <Link href="/nursing-college" className="flex shrink-0 items-center gap-3" aria-label="Nursing College home">
            <Image src="/logonur.png" alt="H P Ghosh Memorial Foundation" width={180} height={80} priority className="h-auto w-[72px] object-contain sm:w-[84px]" />
            <span className="border-l border-border pl-3 text-xs font-semibold leading-5 sm:text-sm">H.P. Ghosh<br />Nursing College</span>
          </Link>
          <Link href="/" className="inline-flex items-center gap-2 rounded-xl border border-border px-3 py-2 text-xs font-semibold text-navy transition-colors hover:border-red hover:text-red sm:order-3 sm:px-4"><ArrowLeft className="size-4" aria-hidden="true" /> Switch College</Link>
          <nav aria-label="Nursing College navigation" className="order-3 flex w-full flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-navy sm:order-2 sm:w-auto sm:gap-5 lg:text-sm">
            <a href="#about" className="hover:text-red">About</a><a href="#programmes" className="hover:text-red">Nursing Programmes</a><a href="#clinical" className="hover:text-red">Clinical Training</a><a href="#academic" className="hover:text-red">Academic Excellence</a><a href="#careers" className="hover:text-red">Careers</a>
          </nav>
        </div>
      </header>
      <main>
        <section className="overflow-hidden bg-white">
          <div className="mx-auto grid max-w-[1240px] items-center gap-8 px-5 py-10 sm:px-8 sm:py-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14 lg:px-10 lg:py-20">
            <div>
              <SectionLabel number="01">Nursing Education</SectionLabel>
              <p className="mt-6 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-navy/60"><MapPin className="size-4 text-red" aria-hidden="true" /> Nimta, Kolkata</p>
              <h1 className="mt-3 text-[2.7rem] font-semibold leading-[1.04] tracking-[-0.05em] text-navy sm:text-5xl lg:text-[4rem]">H.P. Ghosh Nursing College<span className="mt-2 block text-2xl font-normal tracking-tight text-navy/55 sm:text-3xl">Preparing nurses. Strengthening healthcare.</span></h1>
              <p className="mt-6 max-w-xl text-[15px] leading-7 text-muted-foreground">A proposed institution dedicated to professional nursing education, clinical excellence and compassionate patient care.</p>
              <div className="mt-7 flex flex-wrap gap-3"><a href="#programmes" className="inline-flex items-center gap-3 rounded-xl bg-red px-5 py-3 text-sm font-semibold text-white hover:brightness-95">Explore Programmes <ArrowRight className="size-4" aria-hidden="true" /></a><a href="#clinical" className="inline-flex items-center rounded-xl border border-border px-5 py-3 text-sm font-semibold text-navy hover:border-navy">Clinical Training</a></div>
            </div>
            <figure className="relative overflow-hidden rounded-2xl border border-border bg-light-blue shadow-[0_15px_40px_rgba(23,40,92,0.08)]">
              <div className="relative h-[310px] sm:h-[430px] lg:h-[500px]"><Image src="/nursing/nimta-campus.webp" alt="Enhanced image of the proposed H.P. Ghosh Nursing College building in Nimta" fill priority sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover object-center" /><div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-navy/60 to-transparent" /><figcaption className="absolute bottom-4 left-4 rounded-full bg-white/95 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-navy">Nimta, Kolkata · Enhanced campus image</figcaption></div>
            </figure>
          </div>
        </section>
        <section id="about" className="scroll-mt-32 border-y border-border bg-light-grey">
          <div className="mx-auto grid max-w-[1240px] gap-8 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:px-10">
            <div><SectionLabel number="02">About the College</SectionLabel><h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl">Education with a purpose.<span className="block font-normal text-navy/55">Care with compassion.</span></h2></div>
            <div className="space-y-4 text-[15px] leading-7 text-muted-foreground"><p>Establishing H.P. Ghosh Nursing College in Nimta, Kolkata—offering proposed B.Sc. Nursing and General Nursing and Midwifery (GNM) programmes—integrates clinical workforce development, regulatory compliance and institutional healthcare expansion in Eastern India.</p><p>Anchored in the mission of the H.P. Ghosh Memorial Foundation and H.P. Ghosh Hospital (Salt Lake, Kolkata), the initiative brings together clinical and institutional synergy with academic and regulatory excellence.</p></div>
          </div>
        </section>
        <section id="programmes" className="scroll-mt-32 bg-white">
          <div className="mx-auto max-w-[1240px] px-5 py-12 sm:px-8 sm:py-16 lg:px-10 lg:py-20">
            <SectionLabel number="03">Dual-Track Nursing Education</SectionLabel><h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">Our proposed programmes.</h2><p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">Two academic pathways designed to build professional competence and support the healthcare workforce.</p>
            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:gap-7">
              {nursingCards.map((program) => <ProgramCard key={program.title} program={program} />)}
            </div>
            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:gap-7">
              {programmes.map((programme) => { const Icon = programme.icon; return <article id={programme.title === "GNM" ? "gnm" : "bsc-nursing"} key={programme.title} className="scroll-mt-32 rounded-2xl border border-border bg-white p-6 shadow-[0_8px_30px_rgba(23,40,92,0.04)] sm:p-8"><div className="flex items-center justify-between gap-3"><span className="flex size-12 items-center justify-center rounded-xl bg-light-blue text-navy"><Icon className="size-6" aria-hidden="true" /></span><span className="rounded-full bg-light-grey px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wide text-navy/70">{programme.type}</span></div><h3 className="mt-6 text-3xl font-semibold tracking-tight">{programme.title}</h3><p className="mt-1 text-sm font-medium text-navy/70">{programme.name}</p><p className="mt-5 text-sm leading-7 text-muted-foreground">{programme.description}</p><ul className="mt-6 space-y-3 border-t border-border pt-5">{programme.points.map(point => <li key={point} className="flex items-start gap-3 text-sm leading-6 text-navy/80"><span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-red" aria-hidden="true" />{point}</li>)}</ul></article>; })}
            </div>
          </div>
        </section>
        <section id="clinical" className="scroll-mt-32 bg-navy text-white">
          <div className="mx-auto max-w-[1240px] px-5 py-12 sm:px-8 sm:py-16 lg:px-10 lg:py-20">
            <p className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/70"><span className="text-red">04</span><span className="h-px w-8 bg-red" /> Clinical &amp; Institutional Synergy</p>
            <h2 className="mt-4 max-w-3xl text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl">Hospital-to-campus integration.</h2><p className="mt-3 max-w-3xl text-sm leading-7 text-white/70">The proposed clinical education model is anchored in H.P. Ghosh Hospital, Salt Lake, Kolkata, connecting academic learning with tertiary healthcare practice.</p>
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              <article className="rounded-2xl border border-white/15 bg-white/[0.06] p-6 sm:p-8"><span className="text-xs font-semibold text-red">01 / Workforce development</span><h3 className="mt-4 text-xl font-semibold sm:text-2xl">Captive talent pipeline</h3><p className="mt-4 text-sm leading-7 text-white/75">Create a steady, in-house supply of clinically trained, protocol-aligned nursing graduates to support staffing at H.P. Ghosh Hospital and its expanding network of tertiary and specialty facilities, mitigating regional nursing attrition and recruitment bottlenecks.</p></article>
              <article className="rounded-2xl border border-white/15 bg-white/[0.06] p-6 sm:p-8"><span className="text-xs font-semibold text-red">02 / Experiential learning</span><h3 className="mt-4 text-xl font-semibold sm:text-2xl">Bedside-to-classroom integration</h3><p className="mt-4 text-sm leading-7 text-white/75">Leverage the hospital’s tertiary care infrastructure as a parent clinical training ground, with the objective of providing hands-on exposure from early semesters in critical care, neurosciences, surgical and advanced diagnostic units.</p></article>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">{clinicalAreas.map(area => <div key={area} className="rounded-xl border border-white/15 px-4 py-4 text-center text-sm font-medium text-white/90">{area}</div>)}</div>
          </div>
        </section>
        <section id="academic" className="scroll-mt-32 bg-light-grey">
          <div className="mx-auto max-w-[1240px] px-5 py-12 sm:px-8 sm:py-16 lg:px-10 lg:py-20">
            <SectionLabel number="05">Academic &amp; Regulatory Excellence</SectionLabel><h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">A commitment to academic standards.</h2><p className="mt-4 max-w-3xl text-[15px] leading-7 text-muted-foreground">The proposed nursing programmes aim to align academic delivery, clinical training and institutional development with the applicable norms of the following regulatory and university bodies.</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">{regulators.map(regulator => <article key={regulator.acronym} className="rounded-2xl border border-border bg-white p-6"><p className="text-2xl font-semibold tracking-tight text-navy">{regulator.acronym}</p><p className="mt-3 text-sm leading-6 text-muted-foreground">{regulator.title}</p><span className="mt-5 block h-px w-8 bg-red" /></article>)}</div>
            <p className="mt-6 text-xs leading-6 text-muted-foreground">Programme commencement, approvals, affiliation and admission details are subject to applicable regulatory and university requirements and official confirmation. This page describes the proposed institution and its objectives, not an announcement of admission or approval.</p>
          </div>
        </section>
        <section id="careers" className="scroll-mt-32 bg-white">
          <div className="mx-auto max-w-[1240px] px-5 py-12 sm:px-8 sm:py-16 lg:px-10 lg:py-20">
            <SectionLabel number="06">Career Opportunities</SectionLabel>
            <div className="mt-4 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-14">
              <div>
                <h2 className="text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl">
                  Build the future of nursing education with us.
                </h2>
                <p className="mt-4 max-w-xl text-[15px] leading-7 text-muted-foreground">
                  H.P. Ghosh Nursing College is looking for qualified and dedicated academic professionals
                  to contribute to nursing education, student development and clinical learning.
                </p>
              </div>
              <div className="rounded-2xl border border-border bg-light-grey p-6 sm:p-8">
                <div className="flex items-start gap-4">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-white text-navy shadow-sm">
                    <BriefcaseBusiness className="size-6" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-red">Faculty recruitment</p>
                    <h3 className="mt-2 text-xl font-semibold tracking-tight text-navy sm:text-2xl">
                      Current career opportunities
                    </h3>
                  </div>
                </div>
                <p className="mt-5 text-sm leading-7 text-muted-foreground">
                  Applications are invited from eligible candidates for the following positions, subject
                  to the applicable Indian Nursing Council (INC) norms and eligibility requirements:
                </p>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {[
                    "Principal",
                    "Vice Principal",
                    "Professor",
                    "Associate Professor",
                    "Assistant Professor",
                    "Tutors",
                  ].map((role) => (
                    <li key={role} className="flex items-center gap-3 rounded-xl border border-border bg-white px-4 py-3 text-sm font-medium text-navy">
                      <span className="size-2 shrink-0 rounded-full bg-red" aria-hidden="true" />
                      {role}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 border-t border-border pt-5 text-sm leading-7 text-muted-foreground">
                  Interested and eligible candidates may contact the college administration for further
                  information regarding eligibility, application submission and the recruitment process.
                </p>
              </div>
            </div>
            <div className="mx-auto mt-9 max-w-3xl rounded-2xl border border-border bg-white p-6 shadow-sm sm:p-8">
              <h3 className="text-xl font-semibold text-navy">Apply for a Nursing College faculty position</h3>
              <SubmissionForm kind="nursing" />
            </div>
          </div>
        </section>
      </main>
      <footer className="bg-navy text-white"><div className="mx-auto flex max-w-[1240px] flex-col gap-6 px-5 py-9 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-10"><div><p className="text-lg font-semibold">H.P. Ghosh Nursing College</p><p className="mt-2 flex items-center gap-2 text-xs text-white/70"><MapPin className="size-4" aria-hidden="true" /> Nimta, Kolkata, West Bengal</p><p className="mt-2 text-xs text-white/60">An initiative of H P Ghosh Memorial Foundation.</p></div><div className="flex flex-wrap gap-3"><Link href="/" className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-4 py-3 text-xs font-semibold hover:bg-white/10"><ArrowLeft className="size-4" aria-hidden="true" /> All Colleges</Link><Link href="/medical-college" className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-xs font-semibold text-navy hover:bg-light-blue">Medical College <ArrowRight className="size-4" aria-hidden="true" /></Link></div></div><div className="border-t border-white/10 px-5 py-4 text-center text-[11px] text-white/55">© {new Date().getFullYear()} H P Ghosh Memorial Foundation. All rights reserved.</div></footer>
    </div>
  );
}
