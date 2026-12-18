import { BrowserFrame } from "@/components/browser-frame";
import type { WorkMetadata } from "./types";

export const metadata: WorkMetadata = {
  slug: "rah-rah-ice-cream",
  index: "04",
  client: "RAH RAH Ice Cream",
  title: "A hometown ice cream shop, painted like a parade poster.",
  year: 2026,
  scope: ["Web", "Art direction", "Launch"],
  blurb:
    "A pre-opening site for a homemade ice cream shop coming to Copley Circle in Copley, Ohio. Hand-painted sign type, solid colour blocks, and a sign-up list for future taste testers, live two years before the doors open.",
  image: "/cases/rah-rah-ice-cream/hero.png",
  url: "rahrahicecream.com",
  hasCaseStudy: true,
};

export default function RahRahIceCreamCaseStudy() {
  return (
    <>
      <section>
        <h2>The brief</h2>
        <p>
          Hannah Nitz is opening RAH RAH, a homemade ice cream shop in the new
          building at Copley Circle, in summer 2028. Long before the doors
          open, she needed a place to tell Copley it&rsquo;s coming, share why
          she&rsquo;s doing it, and start a list of neighbours who want to help
          taste the recipes. The old page was a Wix placeholder. There was no
          logo and no brand kit yet.
        </p>
      </section>

      <section>
        <h2>What it is</h2>
        <p>
          A one-page launch site built as a run of hand-painted signs. The
          name is a wall-sized sign, every section is one solid colour block,
          and Hannah&rsquo;s own phrases are set like sign painting: poster
          caps, a sign-painter script for the tagline, checkerboard strips and
          scalloped awning edges between blocks. Type only, no photos. The
          palette stays warm on purpose: cream, maroon, tomato, butter, pink,
          waffle-cone gold and cocoa, with no blue, since the shops nearby
          lean blue.
        </p>
      </section>

      <figure>
        <BrowserFrame url="rahrahicecream.com">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/cases/rah-rah-ice-cream/screen-02.png"
            alt="RAH RAH Ice Cream: what we're about, as three painted posters"
          />
        </BrowserFrame>
        <figcaption>
          What we&rsquo;re about: Hannah&rsquo;s three promises as painted
          posters.
        </figcaption>
      </figure>

      <section>
        <h2>Highlights</h2>
        <ul>
          <li>
            A temporary identity that carries the page without a logo, kept
            to named colour and type values so the real brand can replace it
            in one place.
          </li>
          <li>
            A flavour board of coloured strips for what&rsquo;s coming to the
            case, a dashed parade route for the road to opening, and the name
            in globe lights over the sign-up.
          </li>
          <li>
            Motion that fits the theme: a parade-banner ticker, a badge that
            turns slowly, buttons that wobble, lights that flicker on. All of
            it switches off for reduced motion.
          </li>
          <li>
            A taste-tester sign-up that lands straight in a shared Google
            Sheet through a Zapier webhook, with spam traps and a rate limit.
          </li>
          <li>
            Old Wix addresses redirected, link-preview image and tags for
            iMessage and social, and a build that checks itself before every
            deploy.
          </li>
        </ul>
      </section>

      <figure>
        <BrowserFrame url="rahrahicecream.com">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/cases/rah-rah-ice-cream/screen-03.png"
            alt="RAH RAH Ice Cream flavour board"
          />
        </BrowserFrame>
        <figcaption>
          The flavour board: what&rsquo;s coming to the case.
        </figcaption>
      </figure>

      <section>
        <h2>Stack</h2>
        <p>
          Astro and Tailwind CSS, static on Vercel, with one Vercel Function
          for the sign-up form. Londrina Solid, Yellowtail and DM Sans,
          self-hosted. Sign-ups go through Zapier to Google Sheets.
        </p>
      </section>

      <section>
        <h2>Outcome</h2>
        <p>
          The Wix page is gone and rahrahicecream.com now looks like the shop
          Hannah wants to run: loud, warm and local. Copley can follow along
          two years out, and the taste-tester list is already filling.
        </p>
      </section>
    </>
  );
}
