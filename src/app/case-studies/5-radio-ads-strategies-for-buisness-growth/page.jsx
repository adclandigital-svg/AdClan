"use client";

import CaseStudyLayout from "@/components/case-studies/CaseStudyLayout";

export default function RadioAdsStrategiesCaseStudyPage() {
  return (
    <CaseStudyLayout
      breadcrumb="Radio Ads Strategies"
      title="5 Radio Ads Strategies for Business Growth"
      subtitle="Masterclass in Integrated Campaign Execution"
      tagline="How Adclan Media combines high-visibility Inshorts digital placements with mass-reach FM radio campaigns to mesmerize audiences and drive real conversions."
      tags={["Radio Advertising", "Inshorts Digital", "Integrated Media", "Real Estate"]}
      factLine="Integrated Campaign · Sector 12 Greater Noida · Inshorts + Radio Mirchi + Radio City"
      featuredImage={{
        src: "/case-studies/Radio-Advert.webp",
        alt: "Ace Hanei Project",
      }}
      stats={[
        { count: 5, label: "Core Radio Strategies" },
        { value: "Inshorts", label: "ROS & Interstitials" },
        { value: "Radio Mirchi", label: "& Radio City" },
        { value: "360°", label: "Digital + Broadcast Mix" },
      ]}
      navItems={[
        { id: "intro", label: "Introduction" },
        { id: "campaign", label: "Campaign Blueprint" },
        { id: "inshorts", label: "Inshorts Digital" },
        { id: "radio", label: "Radio Excellence" },
        { id: "architecture", label: "Architectural Brilliance" },
        { id: "mastery", label: "Adclan Mastery" },
      ]}
      ctaTitle="Ready to launch a high-recall radio + digital campaign?"
    >
      <section className="cs-ref-section" id="intro">
        <p className="cs-ref-eyebrow">Introduction</p>
        <h2>Integrated Campaign Mastery</h2>
        <p>
          <strong>Ace Hanei :</strong> At Adclan Media we aim at nothing less
          than perfect, delivering campaigns that do not just market but
          mesmerize and help close a sale. This can further be illustrated with
          our new project with the Ace Group the Ace Hanei. Situated in the
          prime Sector 12 Greater Noida, Ace Hanei consists of lavish 3 and 4 BHK
          apartments designed for style and elegance.
        </p>
      </section>

      <section className="cs-ref-section" id="campaign">
        <p className="cs-ref-eyebrow">Campaign Blueprint</p>
        <h2>Adclan Media&apos;s Triumph with Ace Hanei</h2>
        <p>
          To do justice to the size of the Ace Hanei, Adclan developed a
          well-planned and executed integrated marketing campaign that combines
          the speed and flexibility of the internet with the mass appeal of
          conventional media.
        </p>
        <p>
          Controlled but directed to give and drive the following: Here is how
          we set about doing it:
        </p>
      </section>

      <section className="cs-ref-section" id="inshorts">
        <p className="cs-ref-eyebrow">Digital Reach</p>
        <h2>1. Inshorts Digital Campaign</h2>
        <p>
          We utilized Inshorts’ ROS (Run of Site) and interstitial banners to
          keep project in the open eyes of an active and savvy audience around
          the launch.
        </p>
      </section>

      <section className="cs-ref-section" id="radio">
        <p className="cs-ref-eyebrow">Broadcast Reach</p>
        <h2>2. Radio Excellence</h2>
        <p>
          At the same time, we deployed a wide radio advertisement with the
          leading international Players, Radio Mirchi and Radio City.
        </p>
      </section>

      <section className="cs-ref-section" id="architecture">
        <p className="cs-ref-eyebrow">Positioning</p>
        <h2>Ace Hanei Architectural Brilliance and Modern Conveniences</h2>
        <p>
          It is not just a housing project, it is equally an architectural
          innovation that integrates both exquisite aesthetics with utility.
        </p>
      </section>

      <section className="cs-ref-section" id="mastery">
        <p className="cs-ref-eyebrow">Execution</p>
        <h2>Adclan Mastery with Ace Hanei</h2>
        <p>
          The success of this campaign is largely due to Adclan’s proficiency in
          developing custom plans that highlight a project’s strongest points.
        </p>
        <div className="cs-ref-takeaway">
          <p className="q">
            &quot;Ace Hanei was able to outperform the competition because of
            our team&apos;s meticulous approach from conception to
            implementation.&quot;
          </p>
        </div>
      </section>
    </CaseStudyLayout>
  );
}
