"use client";

import CaseStudyLayout from "@/components/case-studies/CaseStudyLayout";

export default function AdclanMarketingAgencyDelhiPage() {
  return (
    <CaseStudyLayout
      breadcrumb="Adclan Media Delhi NCR"
      title="Adclan Media – The Marketing Agency You Were Looking For in Delhi NCR"
      subtitle="Full-Funnel Strategy, Offline Impact & Celebrity Endorsements"
      tagline="Running a business is a full-time job on its own. Welcome to Adclan Media Services Private Limited — real strategy, real execution, and measurable growth."
      tags={["Digital Strategy", "Radio Campaign", "Newspaper & Outdoor", "Celebrity Endorsements"]}
      factLine="Delhi NCR · April 2025 · Integrated Online + Offline Agency"
      featuredImage={{
        src: "/case-studies/artboard-3.webp",
        alt: "Adclan Media Marketing Agency Delhi NCR",
      }}
      stats={[
        { value: "360°", label: "Online + Offline Engine" },
        { value: "Delhi NCR", label: "Local Market Mastery" },
        { value: "Custom", label: "Zero-Template Strategy" },
        { value: "SMB to Enterprise", label: "All Business Sizes" },
      ]}
      navItems={[
        { id: "unique", label: "What Makes Us Unique" },
        { id: "delhi", label: "We Get Delhi NCR" },
        { id: "best", label: "What Makes Us the Best" },
        { id: "lets", label: "Let's Do This" },
      ]}
      ctaTitle="Ready to grow louder, stronger, and smarter?"
    >
      <section className="cs-ref-section" id="unique">
        <p className="cs-ref-eyebrow">Differentiation</p>
        <h2>What Makes Us Unique</h2>
        <p>
          To be honest, running a business is a full-time job on its own, and
          figuring out how to be unique and stand out doesn’t need to add to
          your worry list. Luckily for you, we take the stress off your
          hands—welcome to the Adclan Media Services Private Limited family.
        </p>
        <p>
          Agencies crowning themselves as the best in Delhi NCR claim that
          filling an order is simple. Most won’t even get that initial meeting.
          Take a step back and look—we don’t need to be featured on the overrated
          “Top 10 digital marketing companies in Delhi” lists.
        </p>
        <p>
          Our team actually puts in the hours. We focus on real strategy instead
          of paperwork and useless templates.
        </p>
        <ul className="cs-ref-checklist">
          <li>Digital marketing strategy</li>
          <li>Radio campaign</li>
          <li>Newspaper advertising</li>
          <li>Outdoor marketing</li>
          <li>Celebrity endorsements</li>
        </ul>
        <p>Whatever your business needs, we find a strategy that works.</p>
      </section>

      <section className="cs-ref-section" id="delhi">
        <p className="cs-ref-eyebrow">Regional Expertise</p>
        <h2>We Get Delhi NCR</h2>
        <p>
          Because this is where we live and work, we understand the market
          deeply. From the crowded markets of Delhi to the corporate offices in
          Gurugram, we’ve worked with businesses of all sizes.
        </p>
        <p>With the best digital marketing services in Delhi NCR, we help brands:</p>
        <ul className="cs-ref-checklist">
          <li>Rank higher on Google</li>
          <li>Run powerful online advertising campaigns</li>
          <li>Create strong offline advertising presence</li>
        </ul>
        <div className="cs-ref-callout">
          One shop owner approached us because he needed more customers. After
          running billboard ads and digital campaigns, his store started filling
          with customers within weeks. Want a celebrity promoting your brand? We
          can make that happen too.
        </div>
      </section>

      <section className="cs-ref-section" id="best">
        <p className="cs-ref-eyebrow">Results First</p>
        <h2>What Makes Us the Best</h2>
        <p>
          The reason we stand out as one of the best digital marketing agencies
          in Delhi NCR is simple—results matter more than buzzwords. We don’t
          rely on fancy tools alone. We focus on what actually works for your
          business.
        </p>
        <ul className="cs-ref-pill-list">
          <li>Small businesses</li>
          <li>Large corporations</li>
          <li>Online marketing</li>
          <li>Offline advertising</li>
          <li>Brand promotions</li>
        </ul>
        <p style={{ marginTop: "14px" }}>
          Whether it’s digital campaigns, newspaper ads, radio commercials, or
          celebrity endorsements—Adclan Media delivers solutions that drive real
          growth.
        </p>
      </section>

      <section className="cs-ref-section" id="lets">
        <p className="cs-ref-eyebrow">Key Takeaway</p>
        <h2>Let’s Do This</h2>
        <p>
          If you’re tired of half-baked marketing efforts and want a digital
          marketing agency in Delhi NCR that actually delivers results, let’s
          talk.
        </p>
        <div className="cs-ref-takeaway">
          <p className="q">
            &quot;We’re here to help your brand grow louder, stronger, and
            smarter.&quot;
          </p>
          <p className="a">
            Reach out to Adclan Media and let’s turn your ideas into something
            real.
          </p>
        </div>
      </section>
    </CaseStudyLayout>
  );
}
