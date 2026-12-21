import type { Metadata } from "next";
import Link from "next/link";
import HubStory from "@/components/HubStory";
import type { HubStoryData } from "@/lib/hub-stories";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "About GoMaltaNow | Independent Guide to Malta",
  description:
    "What GoMaltaNow is, who it is for, how we research and check our guides to visiting and moving to Malta, and how to contact us.",
  alternates: { canonical: "/about" },
};

const ABOUT: HubStoryData = {
  id: "about",
  eyebrow: "About GoMaltaNow",
  title: "An independent guide to visiting and living in Malta.",
  intro:
    "GoMaltaNow started from a simple problem: the information you need when you visit or move to Malta is spread across dozens of government websites, forums and outdated blog posts. We bring it together in one place, in plain English, and keep it up to date.",
  blocks: [
    {
      heading: "What you will find here",
      paragraphs: [
        "The [Visit Malta](/visit-malta) section covers the places most visitors want to see, from [Valletta](/visit-malta/valletta) and [Mdina](/visit-malta/mdina-rabat) to [Gozo](/visit-malta/gozo), [Comino](/visit-malta/comino) and [the best beaches](/beaches), with practical details on tickets, opening hours and how to get there.",
        "The [Move to Malta](/move-to-malta) section explains, step by step, how to register your residence, find a job and a home, use the health system and open a bank account, with separate guides for EU and non-EU citizens. Our articles follow changes that affect residents, such as new fees, rules and transport services.",
      ],
    },
    {
      heading: "How we research and check our guides",
      paragraphs: [
        "We base every guide on primary sources: government agencies such as Identità, Jobsplus, the Housing Authority and the Malta Tax and Customs Administration, the National Statistics Office, Heritage Malta, Malta Public Transport, Gozo Channel and the official tourism websites. The sources used for a page are listed at the bottom of it, together with the date the page was last checked.",
        "Rules and prices in Malta change often, especially fees for permits and services. When something changes we update the page and its date. If you spot an error or something out of date, please tell us and we will check it.",
      ],
    },
    {
      heading: "Languages",
      paragraphs: [
        "GoMaltaNow is written in English, and the English version of each page is the reference. To help readers who prefer another language, we also offer Italian, Polish, French, German, Spanish and Ukrainian versions; these are produced with automatic translation, so if anything is unclear, please check the English page.",
      ],
    },
    {
      heading: "Independence and advertising",
      paragraphs: [
        "GoMaltaNow is not a government website and is not linked to any public authority. The guide is free to read and is supported by advertising. Ads are served by Google and are clearly separated from our content; they do not influence what we write. Nothing on this site is legal, tax or immigration advice: for decisions that matter, check the official source or ask a qualified professional.",
        "Photos are mostly from Wikimedia Commons and other free sources, and each one is credited on the page where it appears. You can read how we handle data in our [privacy policy](/privacy).",
      ],
    },
  ],
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#FBF7F2] text-[#171717]">
      <nav className="border-b border-black/10 bg-[#0B0D0F] text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-8">
          <Link
            href="/"
            className="font-serif text-3xl font-semibold tracking-tight md:text-4xl"
          >
            <span className="text-white">GoMalta</span>
            <span className="text-[#C94F32]">Now</span>
          </Link>

          <Link
            href="/"
            className="text-sm font-semibold text-white/70 transition hover:text-white"
          >
            ← Back to home
          </Link>
        </div>
      </nav>

      <HubStory story={ABOUT} tone="cream" />

      <section className="bg-white py-16">
        <div className="mx-auto max-w-3xl px-6 md:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#B83F29]">
            Contact
          </p>

          <h2 className="mt-3 font-serif text-4xl font-medium md:text-5xl">
            Get in touch.
          </h2>

          <p className="mt-5 text-lg leading-8 text-[#625D57]">
            For corrections, suggestions or advertising enquiries, write to{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="font-semibold text-[#B83F29] underline underline-offset-4"
            >
              {CONTACT_EMAIL}
            </a>
            . Every message is welcome, although we cannot give individual
            advice on immigration or tax cases.
          </p>
        </div>
      </section>
    </main>
  );
}
