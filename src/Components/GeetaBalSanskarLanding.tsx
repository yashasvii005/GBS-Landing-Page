// // GeetaBalSanskarLanding.tsx
// // Usage: import GeetaBalSanskarLanding from './GeetaBalSanskarLanding'; export default function Page(){ return <GeetaBalSanskarLanding/> }
"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Mail,
  PlayCircle,
  ChevronRight,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

/**
 * Drop-in React component for a pixel-accurate landing page in Next.js (App Router or Pages).
 * Styling uses TailwindCSS utility classes. Ensure Tailwind is configured in the project.
 *
 * Image assets: place files in /public/images and keep the filenames below OR update the paths.
 *  - /public/images/mockup-hero.png           (phone/app mockup used in hero)
 *  - /public/images/logo.png                   (site logo)
 *  - /public/images/kid-smile.jpg              (kid image for about section)
 *  - /public/images/feat-1.jpg                 (featured audio 1)
 *  - /public/images/feat-2.jpg                 (featured audio 2)
 *  - /public/images/feat-3.jpg                 (featured audio 3)
 *  - /public/images/benefit-1.jpg              (benefit upper-left)
 *  - /public/images/benefit-2.jpg              (benefit upper-right)
 *  - /public/images/benefit-3.jpg              (benefit bottom)
 *  - /public/images/appstore-badge.png         (download badge)
 *  - /public/images/playstore-badge.png        (download badge)
 *  - /public/images/category-*.png             (category icons)
 *
 * Note: For an immediate demo, you can temporarily point all images to the same file.
 */

const palette = {
  bg: "#F7F1F0", // soft warm background (page)
  hero: "#F7F1F0",
  yellow: "#FFE08E",
  peach: "#FFD9C7",
  pink: "#FFE7F0",
  orange: "#FF8A4C",
  dark: "#F7F1F0",
  text: "#F7F1F0",
};

const categories = [
  { id: 1, label: "Mahapurusho ka Parichay", icon: "/images/category-1.png" },
  { id: 2, label: "Sansthano ka Parichay", icon: "images/category-2.png" },
  { id: 3, label: "Satsang", icon: "/images/category-3.png" },
  { id: 4, label: "Audio & Videos", icon: "/images/category-4.png" },
  { id: 5, label: "Geeta Bal Sanskar", icon: "/images/category-5.png" },
  { id: 6, label: "Activities & Trust", icon: "/images/category-6.png" },
  { id: 7, label: "Presentations", icon: "/images/category-6.png" },
];



const featuredAudios = [
  { id: 1, title: "नवश्रीगणेशा", image: "/images/feat-1.jpg" },
  { id: 2, title: "भक्ति गाथा", image: "/images/feat-2.jpg" },
  { id: 3, title: "कृष्ण लीला", image: "/images/feat-3.jpg" },
];


// function SimpleSlider({ items, renderItem, interval = 2800, ariaLabel }: {
//   items: any[];
//   renderItem: (item: any, index: number) => React.ReactNode;
//   interval?: number;
//   ariaLabel?: string;
// }) {
//   const [idx, setIdx] = useState(0);
//   const timerRef = useRef<NodeJS.Timeout | null>(null);
//   const max = items.length;

//   useEffect(() => {
//     timerRef.current = setInterval(() => {
//       setIdx((i) => (i + 1) % max);
//     }, interval);
//     return () => {
//       if (timerRef.current) clearInterval(timerRef.current);
//     };
//   }, [interval, max]);

//   return (
//     <div className="relative w-full overflow-hidden" aria-label={ariaLabel}>
//       <div
//         className="flex transition-transform duration-500 ease-out"
//         style={{ transform: `translateX(-${idx * 100}%)`, width: `${max * 100}%` }}
//       >
//         {items.map((it, i) => (
//           <div key={i} className="w-full shrink-0 px-2 sm:px-4">
//             {renderItem(it, i)}
//           </div>
//         ))}
//       </div>
//       <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-2">
//         {items.map((_, i) => (
//           <button
//             key={i}
//             aria-label={`Go to slide ${i + 1}`}
//             className={`h-1.5 w-6 rounded-full transition-all ${i === idx ? "bg-black/70" : "bg-black/20"}`}
//             onClick={() => setIdx(i)}
//           />
//         ))}
//       </div>
//     </div>
//   );
// }

export default function LandingPage() {
  const heroSlides = useMemo(
    () => [
      { img: "/images/mockup-hero.png" },
      { img: "/images/mockup-hero.png" },
      { img: "/images/mockup-hero.png" },
    ],
    []
  );

  return (
    <main
      className="min-h-screen w-full bg-[\#FFF9F7] text-[color:var(--text)]"
      style={{ ["--text" as any]: palette.text }}
    >
      {/* Top ribbon (very light) */}
      <div className="h-3 w-full bg-white/60" />

      {/* Header */}
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-5 md:px-6">
        <div className="flex items-center gap-3">
          <img
            src="/images/logo.png"
            alt="GBS Logo"
            className="rounded-full"
            style={{
              display: "block",
              position: "relative",
              width: "90.28px",
              height: "100px",
              transform: "rotate(0deg)",
            }}
          />

          {/* <span className="font-semibold tracking-tight text-slate-800">Geeta Bal Sanskar</span> */}
        </div>
        <nav className="hidden items-center gap-6 text-sm text-slate-700 md:flex">
          <a className="hover:opacity-80" href="#categories">
            Categories
          </a>
          <a className="hover:opacity-80" href="#about">
            About
          </a>
          <a className="hover:opacity-80" href="#featured">
            Audios
          </a>
          <a className="hover:opacity-80" href="#benefits">
            Why GBS?
          </a>
        </nav>
        <div className="flex items-center gap-2">
          <img src="/images/wtsp.png" alt="What'sApp" className="h-9 w-auto" />
          <button className="inline-flex items-center rounded-full bg-orange-500 px-6 py-2 text-white font-medium shadow hover:shadow-md transition">
            Login
            <svg
              className="ml-2 h-4 w-4"
              fill="none"
              stroke="white"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>
      </header>

      {/* Hero */}
    <section className="w-full bg-white">
  <div className="mx-auto max-w-[1240px] grid grid-cols-1 md:grid-cols-2 items-center gap-10 px-6 md:px-8 lg:px-12 py-12 md:py-16">
    
    {/* Left Column */}
    <div className="order-2 md:order-1">
      <h1 className="mb-4 font-extrabold text-[#0F172A] text-[42px] leading-[1.2] tracking-tight sm:text-[48px] md:text-[52px]">
        Bringing Indian Culture to Every Child’s Heart
      </h1>
      <p className="mb-8 text-[16px] leading-[1.6] text-[#475569] max-w-[520px]">
        Through stories, prayers, activities, and teachings, the Geeta Bal
        Sanskar app helps children learn about our rich traditions, great
        saints, and moral values — anytime, anywhere.
      </p>
      <div className="flex items-center gap-4">
        <img
          src="/images/playstore-badge.png"
          alt="Google Play"
          className="h-[40px] w-auto"
        />
        <img
          src="/images/appstore-badge.png"
          alt="App Store"
          className="h-[40px] w-auto"
        />
      </div>
    </div>

    {/* Right Column */}
    <div className="order-1 md:order-2 flex justify-center md:justify-end">
      <img
        src="/images/mockup-hero.png"
        alt="App Mockup"
        className="h-[520px] w-auto drop-shadow-lg"
      />
    </div>
  </div>
</section>


{/* Categories */}
<section id="categories" className="w-full bg-[#FFE7A9]/40">
  <div className="mx-auto max-w-6xl px-4 py-10 md:px-8 md:py-14">
    <h2 className="mb-10 text-3xl font-bold text-slate-800">
      Categories
    </h2>

    <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7">
      {categories.map((c) => (
        <div
          key={c.id}
          className="flex flex-col items-center text-center"
        >
          {/* Circle with icon */}
          <div className="flex items-center justify-center h-20 w-20 sm:h-24 sm:w-24 rounded-full bg-white shadow-md hover:shadow-lg transition">
            <img
              src={c.icon}
              alt={c.label}
              className="h-12 w-12 object-contain"
            />
          </div>

          {/* Label under circle */}
          <span className="mt-3 text-sm font-semibold text-slate-800">
            {c.label}
          </span>
        </div>
      ))}
    </div>
  </div>
</section>



     {/* About + Kid */}
<section
  id="about"
  className="w-full h-screen bg-gradient-to-b from-white to-[#FFE7A9]/30"
>
  <div>
    {/* Image takes full width and height */}
    <img
      src="/images/kid-smile.jpg"
      alt="Happy child"
      className="w-full h-full object-cover"
    />
  </div>
</section>

{/* Featured Audios */}
<section id="featured" className="w-full bg-white py-10">
  <div className="mx-auto max-w-6xl px-4 md:px-6">
    <div className="mb-6 flex items-center justify-between">
      <div>
        <h3 className="text-2xl font-bold text-slate-800">
          Featured Audios
        </h3>
        <p className="text-sm text-slate-500">
          Listen every day, even for a few minutes, and see the magic.
        </p>
      </div>
      <button className="hidden sm:flex items-center rounded-lg border border-slate-300 px-4 py-2 text-xs text-slate-700 hover:bg-slate-50">
        View All <ChevronRight className="ml-1 h-4 w-4" />
      </button>
    </div>

    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3">
      {featuredAudios.map((a) => (
        <article
          key={a.id}
          className="group overflow-hidden rounded-2xl bg-white shadow-lg ring-1 ring-black/5 transition duration-300 hover:shadow-xl"
        >
          <img
            src={a.image}
            alt={a.title}
            className="h-52 w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div className="p-4">
            <h4 className="text-sm font-semibold text-slate-800 line-clamp-2">{a.title}</h4>
            <button className="mt-3 inline-flex items-center rounded-lg bg-black px-4 py-2 text-xs text-white hover:bg-gray-800 transition-colors">
              <PlayCircle className="mr-2 h-4 w-4" /> Play Now
            </button>
          </div>
        </article>
      ))}
    </div>
  </div>
</section>


{/* Why Choose */}
<section id="benefits" className="w-full bg-[#FFEEFE]">
  <div className="mx-auto max-w-6xl grid grid-cols-1 gap-6 px-4 py-12 md:grid-cols-2 md:px-6 lg:py-16">

    {/* Left: Images */}
    <div className="grid grid-cols-2 gap-3">
      <div className="h-48 sm:h-56 overflow-hidden rounded-2xl">
        <img
          src="/images/benefit-1.jpg"
          alt="benefit"
          className="h-full w-full object-cover"
        />
      </div>
      <div className="h-48 sm:h-56 overflow-hidden rounded-2xl">
        <img
          src="/images/benefit-2.jpg"
          alt="benefit"
          className="h-full w-full object-cover"
        />
      </div>
      <div className="col-span-2 h-48 sm:h-56 overflow-hidden rounded-2xl">
        <img
          src="/images/benefit-3.jpg"
          alt="benefit"
          className="h-full w-full object-cover"
        />
      </div>
    </div>

    {/* Right: Content */}
    <div className="flex flex-col justify-center">
      <h3 className="mb-3 text-2xl font-bold text-slate-800 sm:text-3xl">
        Why Choose Geeta Bal Sanskar?
      </h3>
      <p className="mb-6 text-sm leading-relaxed text-slate-700 sm:text-base">
        We bring Indian culture to life with engaging stories of saints, a rich
        library of audios and videos, interactive activities and books, daily
        guided prayers, and dedicated spaces for children, sisters, and devotees
        alike.
      </p>
      <ul className="space-y-3 text-sm sm:text-base text-slate-700">
        {[
          "Engaging stories and teachings to learn from the lives of great saints and cultural heroes.",
          "An audio and video library with spiritual songs, mantras, and inspiring talks for kids.",
          "Activities and books to explore through our curated collection.",
          "Daily prayers and stutis with guided audio for each day of the week.",
          "Dedicated sections for kids, sisters, and devotees.",
        ].map((t, i) => (
          <li key={i} className="flex items-start gap-2">
            <CheckCircle2 className="mt-0.5 h-5 w-5 text-green-600" /> {t}
          </li>
        ))}
      </ul>
    </div>
  </div>
</section>



      {/* Stats */}
      <section className="w-full bg-gradient-to-r from-[\#FFF0E7] to-[\#FFE7A9]/60">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-4 px-4 py-8 sm:grid-cols-4 md:px-6">
          {stats.map((s) => (
            <div
              key={s.id}
              className="rounded-2xl bg-white p-5 text-center shadow-sm ring-1 ring-black/5"
            >
              <div className="text-2xl font-extrabold text-slate-900">
                {s.value}
              </div>
              <div className="text-xs font-medium text-slate-600">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter + CTA */}
      <section className="w-full bg-white">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 py-10 md:grid-cols-2 md:px-6">
          <div className="rounded-2xl bg-[\#F7F7F7] p-6 shadow-sm">
            <h4 className="mb-1 text-lg font-semibold text-slate-800">
              Subscribe to our Newsletter
            </h4>
            <p className="mb-4 text-xs text-slate-600">
              Get new lessons & activities in your inbox every week.
            </p>
            <NewsletterForm />
          </div>
          <div className="rounded-2xl bg-[\#FFF3E7] p-6 text-center shadow-sm">
            <h4 className="mb-2 text-lg font-semibold text-slate-800">
              Join Our Teacher Training Program
            </h4>
            <p className="mx-auto mb-4 max-w-md text-sm text-slate-700">
              A scalable curriculum for morning assemblies and value education
              at schools.
            </p>
            <a
              href="#"
              className="inline-flex items-center rounded-xl bg-black px-4 py-2 text-sm text-white"
            >
              Apply Now <ArrowRight className="ml-2 h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full border-t border-black/10 bg-white/80">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-center text-xs text-slate-600 md:flex-row md:px-6">
          <div className="flex items-center gap-2">
            <img
              src="/images/logo.png"
              alt="GBS Logo"
              className="h-8 w-8 rounded-full"
            />
            <span>© Geeta Bal Sanskar</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:opacity-80">
              Privacy Policy
            </a>
            <a href="#" className="hover:opacity-80">
              Terms
            </a>
            <a href="#" className="hover:opacity-80">
              Contact
            </a>
          </div>
          <div className="flex items-center gap-2">
            <span className="sr-only">socials</span>
            <span className="inline-block h-2 w-2 rounded-full bg-slate-400" />
            <span className="inline-block h-2 w-2 rounded-full bg-slate-400" />
            <span className="inline-block h-2 w-2 rounded-full bg-slate-400" />
          </div>
        </div>
      </footer>
    </main>
  );
}

function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("error");
      return;
    }
    try {
      setStatus("loading");
      // Simulate a dynamic action; replace with a real POST /api/subscribe
      await new Promise((r) => setTimeout(r, 800));
      setStatus("success");
      setEmail("");
    } catch {
      setStatus("error");
    }
  };

  return (
    <form onSubmit={submit} className="flex w-full max-w-md items-center gap-2">
      <div className="relative w-full">
        <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="h-11 w-full rounded-xl border border-slate-300 pl-9 pr-3 text-sm outline-none ring-black/5 focus:ring"
          required
        />
      </div>
      <button
        type="submit"
        className="h-11 shrink-0 rounded-xl bg-black px-4 text-sm font-medium text-white disabled:opacity-60"
        disabled={status === "loading"}
      >
        {status === "loading"
          ? "Submitting…"
          : status === "success"
          ? "Done"
          : "Subscribe"}
      </button>
      {status === "error" && (
        <span className="ml-2 text-xs text-red-600">
          Please enter a valid email.
        </span>
      )}
    </form>
  );
}
