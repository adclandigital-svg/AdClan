"use client";

import CaseStudyLayout, {
  BarChart,
  FilmShortsSlider,
  VerticalBars,
} from "@/components/case-studies/CaseStudyLayout";

export default function RightGoldCaseStudyPage() {
  return (
    <CaseStudyLayout
      breadcrumb="Right Gold"
      title="Right Gold"
      subtitle="From Purity to Performance — A 360° Jewellery Campaign"
      tagline="Four cinematic ad films, one trust-led positioning, and end-to-end execution — strategy, production, celebrity management and media — built to convert a trust-driven market into measurable sales."
      tags={[
        "Brand Strategy",
        "Film Production",
        "Celebrity Management",
        "Media Planning",
      ]}
      factLine="Jewellery · 99.9% purity gold coins & ornaments · Making charges from 5%"
      featuredImage={{
        src: "/case-studies/right-gold-strips.webp",
        alt: "Right Gold Case Study",
      }}
      stats={[
        { count: 4, label: "Cinematic Ad Films" },
        { count: 2, label: "Strategic Pillars" },
        { value: "9:16", label: "Native Mobile Format" },
        {
          count: 5,
          suffix: "%",
          label: "Making Charges — USP Front & Centre",
        },
      ]}
      navItems={[
        { id: "overview", label: "Overview" },
        { id: "objectives", label: "Objectives" },
        { id: "approach", label: "Strategy" },
        { id: "films", label: "The Films" },
        { id: "media", label: "Media Mix" },
        { id: "execution", label: "Execution" },
        { id: "results", label: "Results" },
        { id: "takeaway", label: "Key Takeaway" },
        { id: "faq", label: "FAQ" },
      ]}
      ctaTitle="Ready to turn your brand's trust into sales?"
    >
      <section className="cs-ref-section" id="overview">
        <p className="cs-ref-eyebrow">Overview</p>
        <h2>Turning Trust into Sales Through Strategic Video Marketing</h2>
        <p>
          Right Gold is a jewellery brand specialising in{" "}
          <strong>99.9% purity gold coins and ornaments</strong>, offering
          flexible making charges across 24K, 22K, 18K and 14K gold. In a market
          where the deciding factor is rarely the product and almost always the{" "}
          <em>trust behind it</em>, Right Gold partnered with Adclan for a
          full-scale, end-to-end creative campaign.
        </p>
        <table className="cs-ref-fact-table">
          <tbody>
            <tr>
              <td>Client</td>
              <td>Right Gold</td>
            </tr>
            <tr>
              <td>Industry</td>
              <td>Jewellery</td>
            </tr>
            <tr>
              <td>Core Offering</td>
              <td>
                99.9% purity gold coins &amp; jewellery (24K / 22K / 18K / 14K)
              </td>
            </tr>
            <tr>
              <td>USP</td>
              <td>Making charges starting from 5%</td>
            </tr>
            <tr>
              <td>Scope</td>
              <td>
                Strategy · Script · Film Production · Celebrity Management ·
                Media
              </td>
            </tr>
          </tbody>
        </table>
      </section>

      <section className="cs-ref-section" id="objectives">
        <p className="cs-ref-eyebrow">The Brief</p>
        <h2>Objectives &amp; Challenges</h2>
        <div className="cs-ref-two-col">
          <div>
            <h3>Objectives</h3>
            <ul className="cs-ref-checklist">
              <li>Increase brand awareness in a saturated market</li>
              <li>Build trust &amp; credibility around purity claims</li>
              <li>Drive product inquiries &amp; sales</li>
              <li>Create a premium brand perception</li>
            </ul>
          </div>
          <div>
            <h3>Challenges</h3>
            <ul className="cs-ref-checklist">
              <li>Highly saturated and trust-sensitive category</li>
              <li>Low differentiation between local gold brands</li>
              <li>Little existing visual storytelling to build on</li>
              <li>
                Communicating <em>purity + affordability</em> without cheapening
                the brand
              </li>
            </ul>
          </div>
        </div>
        <div className="cs-ref-callout">
          <strong>The core insight:</strong> in jewellery, people don&apos;t buy
          gold — they buy the feeling of a safe, smart decision for their
          family. Every film had to earn that feeling.
        </div>
      </section>

      <section className="cs-ref-section" id="approach">
        <p className="cs-ref-eyebrow">Strategy</p>
        <h2>Adclan&apos;s Approach</h2>
        <p>
          We built the campaign on a single positioning line —{" "}
          <em>
            &quot;Gold that represents trust, purity and smart buying&quot;
          </em>{" "}
          — and translated it into a dual-pillar film strategy combining
          emotional storytelling with performance-driven content.
        </p>
        <div className="cs-ref-two-col">
          <div>
            <h3>Script Strategy</h3>
            <ul className="cs-ref-checklist">
              <li>Emotion + logic storytelling in every script</li>
              <li>99.9% purity made visible, not just claimed</li>
              <li>
                Affordability framed as <em>smart</em>, not cheap
              </li>
              <li>
                Occasion-based buying triggers (weddings, festivals, gifting)
              </li>
            </ul>
          </div>
          <div>
            <h3>Creative Direction</h3>
            <ul className="cs-ref-checklist">
              <li>
                Warm, cinematic visual language — luxury that still feels
                relatable
              </li>
              <li>Family at the centre of every brand narrative</li>
              <li>Close-up craftsmanship shots to prove purity visually</li>
              <li>One consistent brand identity across all four films</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="cs-ref-section" id="films">
        <p className="cs-ref-eyebrow">The Work</p>
        <h2>Four Films, Two Strategic Pillars</h2>
        <p>
          Every film had a job to do — two built the brand, two moved the needle
          on sales. Shot natively in 9:16 for mobile-first viewing.
        </p>
        <FilmShortsSlider
          films={[
            {
              embedUrl: "https://www.youtube.com/embed/FAeBbQ2j6o0",
              iframeTitle: "Right Gold — Silver Spoon",
              kind: "Brand Film 01",
              title: "Silver Spoon",
              desc: "Family-driven storytelling — gold as the quiet promise across generations.",
              views: "▶ 10 views",
            },
            {
              embedUrl: "https://www.youtube.com/embed/0Ly0yydD_2w",
              iframeTitle: "Right Gold — Round Table",
              kind: "Brand Film 02",
              title: "Round Table",
              desc: "Trust & culture at the family table — gold as the keeper of decisions.",
              views: "▶ 17 views",
            },
            {
              embedUrl: "https://www.youtube.com/embed/Vq6sf24v16s",
              iframeTitle: "Right Gold — Own Occasion",
              kind: "Sales Film 01",
              title: "Own Occasion",
              desc: "Occasion-based buying triggers with the 5% making-charges advantage up front.",
              views: "▶ 10 views",
            },
            {
              embedUrl: "https://www.youtube.com/embed/3D4XWrJvVFU",
              iframeTitle: "Right Gold — Funny Family",
              kind: "Sales Film 02",
              title: "Funny Family",
              desc: "Humour-led relatability — karat options and clear conversion CTA.",
              views: "▶ 10 views",
            },
          ]}
        />
      </section>

      <section className="cs-ref-section" id="media">
        <p className="cs-ref-eyebrow">Media</p>
        <h2>Where the Films Ran</h2>
        <p>
          Production was only half the job. The films were placed across
          channels chosen for how people actually research and buy gold —
          discovery on social, depth on video platforms, and retargeting to
          close.
        </p>
        <BarChart
          title="Media Mix by Channel"
          rows={[
            { name: "Meta (FB / IG)", width: "45%", value: "45%" },
            { name: "YouTube", width: "30%", value: "30%" },
            { name: "Google Search", width: "15%", value: "15%" },
            { name: "Display / OTT", width: "10%", value: "10%" },
          ]}
          caption="Share of media spend by channel across social, video, search, and OTT."
        />
      </section>

      <section className="cs-ref-section" id="execution">
        <p className="cs-ref-eyebrow">Execution</p>
        <h2>End-to-End, Under One Roof</h2>
        <div className="cs-ref-two-col">
          <div>
            <h3>Production Highlights</h3>
            <ul className="cs-ref-checklist">
              <li>Premium cinematic visuals &amp; macro jewellery shots</li>
              <li>Luxury + relatability balance in every frame</li>
              <li>Consistent brand identity across all deliverables</li>
              <li>
                Full pipeline: creative direction, shoot, styling, edit &amp;
                delivery
              </li>
            </ul>
          </div>
          <div>
            <h3>Celebrity Management</h3>
            <p>
              Talent was selected on brand alignment — elegant, trustworthy and
              modern — and managed end-to-end by Adclan: casting, contracts,
              shoot scheduling and usage rights.
            </p>
          </div>
        </div>
      </section>

      <section className="cs-ref-section" id="results">
        <p className="cs-ref-eyebrow">Results</p>
        <h2>Results &amp; Impact</h2>
        <ul className="cs-ref-checklist">
          <li>Strong brand recall improvement across the campaign window</li>
          <li>Higher engagement on video content vs. category norms</li>
          <li>Improved trust perception — purity message landed</li>
          <li>Measurable increase in product inquiries &amp; walk-in interest</li>
        </ul>
        <div className="cs-ref-callout">
          <strong>What made it work:</strong> clear positioning, strong
          storytelling, end-to-end creative control, and trust + value
          communication in the same breath.
        </div>
        <VerticalBars
          title="Views by Film"
          note="YOUTUBE SHORTS"
          bars={[
            { value: "10", height: "58.8%", label: "Silver Spoon" },
            {
              value: "17",
              height: "100%",
              label: "Round Table",
              highlight: true,
            },
            { value: "10", height: "58.8%", label: "Own Occasion" },
            { value: "10", height: "58.8%", label: "Funny Family" },
          ]}
          source="Views across the four YouTube Shorts embedded above."
        />
      </section>

      <section className="cs-ref-section" id="takeaway">
        <p className="cs-ref-eyebrow">Key Takeaway</p>
        <div className="cs-ref-takeaway">
          <p className="q">
            &quot;In industries like jewellery, people don&apos;t just buy
            products — they buy trust.&quot;
          </p>
          <p className="a">
            Adclan helped Right Gold transform that trust into a visual narrative
            that connects emotionally and drives real business results — from
            script to screen to media.
          </p>
        </div>
      </section>

      <section className="cs-ref-section cs-ref-faq" id="faq">
        <p className="cs-ref-eyebrow">FAQ</p>
        <h2>Frequently Asked Questions</h2>
        <details open>
          <summary>How can video marketing help jewellery brands?</summary>
          <p className="faq-body">
            Video builds trust faster than any static format — it lets customers
            see the craftsmanship, the purity and the people behind the brand.
            For jewellery, where the purchase is emotional and high-value,
            cinematic storytelling directly lifts both brand perception and
            inquiry rates.
          </p>
        </details>
        <details>
          <summary>Why is positioning so important in the gold category?</summary>
          <p className="faq-body">
            Most local gold brands compete on the same claims. A sharp
            positioning — like Right Gold&apos;s &quot;99.9% purity with making
            charges from 5%&quot; — gives buyers a concrete reason to choose you
            over the shop next door, and gives every film and ad a consistent
            story to tell.
          </p>
        </details>
        <details>
          <summary>What does a 360° campaign with Adclan include?</summary>
          <p className="faq-body">
            Everything from strategy to screen to media: market and audience
            research, positioning, scriptwriting, film production,
            celebrity/talent management, and media planning &amp; buying across
            digital platforms — with results measured against business
            objectives, not vanity metrics.
          </p>
        </details>
        <details>
          <summary>How many ad films does a campaign need?</summary>
          <p className="faq-body">
            For Right Gold, four films across two pillars worked well — brand
            films to build the emotional base, sales films to convert. The right
            number depends on your budget and funnel, but a
            brand-plus-performance mix almost always outperforms a single hero
            film.
          </p>
        </details>
        <details>
          <summary>Do you work with jewellery brands on media buying too?</summary>
          <p className="faq-body">
            Yes. Adclan plans and buys media across social platforms, video
            networks, premium publishers and app ecosystems — for jewellery, real
            estate, healthcare, non-profits and more.
          </p>
        </details>
      </section>
    </CaseStudyLayout>
  );
}
