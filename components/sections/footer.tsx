import { Reveal } from "@/components/scroll/reveal";
import { CONTACT, LINKS } from "@/lib/resume";

export const Footer = () => (
  <footer className="border-t border-zinc-800/70" id="contact">
    <Reveal
      className="mx-auto max-w-[1600px] px-6 pb-8 pt-20 text-center sm:pb-10 sm:pt-24 lg:px-12 lg:py-28"
    >
      <a
        className="text-outline mx-auto block w-fit text-[clamp(3rem,11vw,10rem)] font-black uppercase leading-[0.9] tracking-tighter transition-colors hover:text-amber-400 hover:[-webkit-text-stroke-width:0]"
        data-reveal
        href={`mailto:${CONTACT.email}`}
      >
        Let&apos;s talk
      </a>
      <div
        className="mt-10 flex flex-col items-center justify-center gap-4 sm:mt-12 sm:flex-row sm:flex-wrap sm:gap-x-8 sm:gap-y-4"
        data-reveal
      >
        <a
          className="text-lg text-zinc-200 underline decoration-amber-400/60 underline-offset-8 transition-colors hover:text-amber-300"
          href={`mailto:${CONTACT.email}`}
        >
          {CONTACT.email}
        </a>
        <a
          className="text-lg text-zinc-200 underline decoration-amber-400/60 underline-offset-8 transition-colors hover:text-amber-300"
          href={LINKS.githubPersonal}
          rel="noreferrer"
          target="_blank"
        >
          GitHub
        </a>
        <a
          className="text-lg text-zinc-200 underline decoration-amber-400/60 underline-offset-8 transition-colors hover:text-amber-300"
          href={LINKS.linkedinPersonal}
          rel="noreferrer"
          target="_blank"
        >
          Linkedin
        </a>
        <span className="text-zinc-500">{CONTACT.phone}</span>
      </div>
      <div
        className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
        data-reveal
      >
        <a
          className="w-full rounded-full bg-amber-400 px-7 py-3 text-sm font-semibold text-zinc-950 transition-colors hover:bg-amber-300 sm:w-auto"
          href={LINKS.resume}
          rel="noreferrer"
          target="_blank"
        >
          View resume
        </a>
        <a
          className="w-full rounded-full border border-zinc-700 px-7 py-3 text-sm font-medium text-zinc-200 transition-colors hover:border-amber-400/60 hover:text-amber-300 sm:w-auto"
          download
          href={LINKS.resume}
        >
          Download resume
        </a>
      </div>
      <p
        className="mt-12 font-mono text-xs uppercase tracking-[0.2em] text-zinc-600 sm:mt-20"
        data-reveal
      >
        {CONTACT.name} / {CONTACT.location}
      </p>
    </Reveal>
  </footer>
);
