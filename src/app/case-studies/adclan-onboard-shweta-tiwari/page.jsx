"use client";

import CaseStudyLayout from "@/components/case-studies/CaseStudyLayout";

export default function ShwetaTiwariCaseStudyPage() {
  return (
    <CaseStudyLayout
      breadcrumb="Kidsmate × Shweta Tiwari"
      title="Adclan Onboard Shweta Tiwari as Brand Ambassador for Kidsmate"
      subtitle="Emotional Storytelling & Celebrity Endorsement for Leader Cycles"
      tagline="How Adclan paired celebrated actress Shweta Tiwari with Kidsmate Cycles to build family trust, digital rights, and national brand recall."
      tags={["Celebrity Management", "Brand Positioning", "Digital Rights", "Storytelling"]}
      factLine="Brand Campaign · Kidsmate by Leader Cycles · Jindal Fine Industries"
      featuredImage={{
        src: "/case-studies/sweta.webp",
        alt: "Shweta Tiwari Kidsmate",
      }}
      stats={[
        { value: "National", label: "Brand Ambassador Campaign" },
        { value: "100%", label: "Image Digital Rights" },
        { value: "Family-First", label: "Emotional Positioning" },
        { value: "Leader Cycles", label: "Flagship Sub-Brand" },
      ]}
      navItems={[
        { id: "match", label: "The Right Match" },
        { id: "strategy", label: "Strategizing Excellence" },
        { id: "legacy", label: "A Legacy of Trust" },
        { id: "story", label: "Driving Results" },
        { id: "future", label: "Partnering for Tomorrow" },
      ]}
      ctaTitle="Looking for a celebrity endorsement that builds real brand trust?"
    >
      <section className="cs-ref-section" id="match">
        <p className="cs-ref-eyebrow">Overview</p>
        <h2>Just The Right Match For Kidsmate Bicycles</h2>
        <p>
          Adclan Onboards Shweta Tiwari as Brand Ambassador for Kidsmate – A
          significant milestone for us, a leading communication design and media
          consultancy agency, that is Adclan now announces the onboarding of
          Shweta Tiwari as the brand ambassador for Kidsmate Cycles.
        </p>
        <p>
          Leader Cycle’s sub-brand Kidsmate is all about spreading happiness,
          adventure and healthy living among children. Jindal Fine Industries
          asked us to find a friendly face who could connect with families and
          represent trust.
        </p>
        <p>
          Shweta Tiwari emerged as the perfect choice because of her reputation
          as a devoted mother and her popularity among Indian families.
        </p>
      </section>

      <section className="cs-ref-section" id="strategy">
        <p className="cs-ref-eyebrow">Strategy</p>
        <h2>Adclan: Strategizing Excellence</h2>
        <p>
          Adclan played a crucial role in planning and executing this campaign.
          From brand positioning to celebrity negotiations, our team ensured the
          partnership aligned perfectly with Kidsmate’s emotional branding.
        </p>
        <p>
          Securing Image Digital Rights also allowed Kidsmate to use exclusive
          visuals across digital platforms.
        </p>
      </section>

      <section className="cs-ref-section" id="legacy">
        <p className="cs-ref-eyebrow">Brand Heritage</p>
        <h2>Leader Cycle: A Legacy of Trust</h2>
        <p>
          Jindal Fine Industries counts Kidsmate Cycles among its flagship
          offerings under Leader Cycles, a brand trusted by thousands of users
          across India.
        </p>
        <p>
          With Rahul Dev already associated with Leader Cycles, this partnership
          further strengthens the company’s credibility.
        </p>
      </section>

      <section className="cs-ref-section" id="story">
        <p className="cs-ref-eyebrow">Impact</p>
        <h2>Driving Results through Strategy</h2>
        <p>
          At Adclan, branding is about emotional connection. This campaign was
          designed to showcase Kidsmate as a joyful and trustworthy brand
          through Shweta Tiwari’s influence.
        </p>
        <p>
          By combining creativity with data-driven marketing, we built a
          storytelling framework that resonates with Indian families.
        </p>
      </section>

      <section className="cs-ref-section" id="future">
        <p className="cs-ref-eyebrow">Key Takeaway</p>
        <h2>Partnering for Tomorrow</h2>
        <p>
          This collaboration highlights Adclan’s ability to transform brand
          visions into real market impact. Through innovative campaigns and
          strategic storytelling, we help brands grow and create lasting
          impressions.
        </p>
        <div className="cs-ref-takeaway">
          <p className="q">
            &quot;If you’re looking for partners who know how to bring a brand
            vision to life, Adclan is your answer.&quot;
          </p>
        </div>
      </section>
    </CaseStudyLayout>
  );
}
