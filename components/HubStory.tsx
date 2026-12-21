import Link from "next/link";
import type { HubStoryData } from "@/lib/hub-stories";

// Testo di approfondimento per le pagine "hub" (Valletta, Mdina, spiagge, ecc.).
// Nei paragrafi, [testo](/percorso) diventa un link interno.
function withLinks(text: string) {
  const parts: React.ReactNode[] = [];
  const re = /\[([^\]]+)\]\((\/[^)\s]*)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    parts.push(
      <Link
        key={m.index}
        href={m[2]}
        className="font-semibold text-[#B83F29] underline decoration-[#B83F29]/40 underline-offset-4 transition hover:decoration-[#B83F29]"
      >
        {m[1]}
      </Link>,
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

export default function HubStory({
  story,
  tone = "white",
}: {
  story: HubStoryData;
  tone?: "white" | "cream";
}) {
  return (
    <section
      id={story.id}
      className={`${tone === "white" ? "bg-white" : "bg-[#FBF7F2]"} py-20`}
    >
      <div className="mx-auto max-w-3xl px-6 md:px-8">
        <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#B83F29]">
          {story.eyebrow}
        </p>

        <h2 className="mt-3 font-serif text-4xl font-medium leading-tight md:text-5xl">
          {story.title}
        </h2>

        {story.intro && (
          <p className="mt-6 text-lg leading-relaxed text-[#625D57] md:text-xl">
            {withLinks(story.intro)}
          </p>
        )}

        {story.blocks.map((block) => (
          <div key={block.heading} className="mt-12">
            <h3 className="font-serif text-2xl font-medium md:text-3xl">
              {block.heading}
            </h3>

            {block.paragraphs.map((p, i) => (
              <p key={i} className="mt-4 text-lg leading-8 text-[#625D57]">
                {withLinks(p)}
              </p>
            ))}
          </div>
        ))}

        {story.note && (
          <p className="mt-12 border-t border-[#E3D4CA] pt-6 text-sm leading-6 text-[#625D57]">
            {withLinks(story.note)}
          </p>
        )}
      </div>
    </section>
  );
}
