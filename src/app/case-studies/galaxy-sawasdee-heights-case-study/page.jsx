"use client";

import CaseStudyLayout from "@/components/case-studies/CaseStudyLayout";

export default function GalaxyCaseStudyPage() {
  return (
    <CaseStudyLayout
      breadcrumb="Galaxy Sawasdee Heights"
      title="Galaxy Sawasdee Heights"
      subtitle="How Adclan Drove Awareness & Sales for a Premium Real Estate Project"
      tagline="Galaxy Sawasdee Heights partnered with Adclan to increase brand awareness and generate quality leads for its premium 3BHK and 4BHK residential offering through radio, outdoor, and digital."
      tags={["Media Planning", "Radio Advertising", "Outdoor Campaigns", "Real Estate"]}
      factLine="Real Estate · 3BHK & 4BHK Apartments · Radio City + Prime Outdoor + Digital"
      featuredImage={{
        src: "/case-studies/galaxy-strip.webp",
        alt: "Galaxy Sawasdee Heights",
      }}
      stats={[
        { value: "360°", label: "Real Estate Strategy" },
        { value: "3 & 4 BHK", label: "Residential Positioning" },
        { value: "Radio City", label: "Broadcast Reach" },
        { value: "Multi-Channel", label: "Offline + Digital" },
      ]}
      navItems={[
        { id: "overview", label: "Overview" },
        { id: "client", label: "Client" },
        { id: "objectives", label: "Objectives" },
        { id: "strategy", label: "Strategy" },
        { id: "radio", label: "Radio" },
        { id: "outdoor", label: "Outdoor" },
        { id: "results", label: "Results" },
        { id: "about", label: "About Adclan" },
      ]}
      ctaTitle="Ready to scale your real estate project with Adclan?"
    >
      <section className="cs-ref-section" id="overview">
        <p className="cs-ref-eyebrow">Overview</p>
        <h2>Galaxy Sawasdee Heights Case Study</h2>
        <p>
          Galaxy Sawasdee Heights partnered with Adclan to increase brand
          awareness and generate quality leads for its premium residential
          offering.
        </p>
        <p>
          The goal was to position the project as a desirable living destination
          while driving real buyer interest for 3BHK and 4BHK apartments.
        </p>
        <p>
          Adclan executed a multi-channel campaign combining radio, outdoor
          advertising, and digital presence to maximize reach and conversions.
        </p>
        <table className="cs-ref-fact-table">
          <tbody>
            <tr>
              <td>Client</td>
              <td>Galaxy Sawasdee Heights</td>
            </tr>
            <tr>
              <td>Industry</td>
              <td>Real Estate</td>
            </tr>
            <tr>
              <td>Offering</td>
              <td>Spacious 3BHK &amp; Luxurious 4BHK Apartments</td>
            </tr>
            <tr>
              <td>Channels</td>
              <td>Radio (Radio City) · Outdoor Hoardings · Digital Presence</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section className="cs-ref-section" id="client">
        <p className="cs-ref-eyebrow">Client Background</p>
        <h2>The Project</h2>
        <p>
          Galaxy Sawasdee Heights is a premium residential development offering:
        </p>
        <ul className="cs-ref-checklist">
          <li>Spacious 3BHK apartments</li>
          <li>Luxurious 4BHK apartments</li>
        </ul>
        <p>
          The project is designed for modern urban families seeking comfort,
          connectivity, and lifestyle amenities.
        </p>
      </section>

      <section className="cs-ref-section" id="objectives">
        <p className="cs-ref-eyebrow">The Brief</p>
        <h2>Campaign Objectives</h2>
        <div className="cs-ref-two-col">
          <div>
            <h3>Primary Objectives</h3>
            <ul className="cs-ref-checklist">
              <li>Build strong brand awareness in the local market</li>
              <li>Generate qualified leads for property sales</li>
            </ul>
          </div>
          <div>
            <h3>Secondary Objectives</h3>
            <ul className="cs-ref-checklist">
              <li>Position the project as a premium residential choice</li>
              <li>Increase walk-ins and inquiries</li>
              <li>Establish a strong digital presence</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="cs-ref-section" id="strategy">
        <p className="cs-ref-eyebrow">Strategy</p>
        <h2>Adclan Strategy</h2>
        <p>
          Adclan implemented a 360° real estate marketing strategy focused on:
        </p>
        <ul className="cs-ref-checklist">
          <li>Mass awareness (Radio + Outdoor)</li>
          <li>High-impact visibility in key locations</li>
          <li>Digital presence for lead capture</li>
        </ul>
        <div className="cs-ref-callout">
          Be visible where buyers listen, travel, and search
        </div>
      </section>

      <section className="cs-ref-section" id="radio">
        <p className="cs-ref-eyebrow">Broadcast Media</p>
        <h2>Radio Advertising Campaign</h2>
        <p>
          To reach a wide and relevant audience, Adclan launched a radio
          campaign.
        </p>
        <p>
          <strong>Station Used:</strong> Radio City
        </p>
        <h3>Why Radio Worked</h3>
        <ul className="cs-ref-checklist">
          <li>High engagement among daily commuters</li>
          <li>Strong local targeting</li>
          <li>Repetition builds trust in real estate decisions</li>
        </ul>
        <p>
          This helped the project stay top-of-mind for potential homebuyers.
        </p>
      </section>

      <section className="cs-ref-section" id="outdoor">
        <p className="cs-ref-eyebrow">OOH Media</p>
        <h2>Outdoor Advertising Campaign</h2>
        <p>
          To reinforce visibility, Adclan executed outdoor hoarding campaigns in
          high-traffic areas.
        </p>
        <div className="cs-ref-two-col">
          <div>
            <h3>Key Highlights</h3>
            <ul className="cs-ref-checklist">
              <li>Strategic placement in prime locations</li>
              <li>High-frequency visibility for commuters</li>
              <li>Strong visual branding of the project</li>
            </ul>
          </div>
          <div>
            <h3>Impact</h3>
            <ul className="cs-ref-checklist">
              <li>Continuous brand exposure</li>
              <li>Increased recall among local buyers</li>
              <li>Strong offline presence</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="cs-ref-section" id="results">
        <p className="cs-ref-eyebrow">Results</p>
        <h2>Results &amp; Impact</h2>
        <p>Through this integrated campaign, Adclan helped:</p>
        <ul className="cs-ref-checklist">
          <li>Increase brand visibility across target locations</li>
          <li>Generate high-intent real estate inquiries</li>
          <li>Build a strong market presence for the project</li>
        </ul>
        <p>
          The combination of offline + digital strategy ensured consistent
          engagement with potential buyers.
        </p>
        <h3>Why This Campaign Worked</h3>
        <ul className="cs-ref-pill-list">
          <li>Multi-channel execution</li>
          <li>Strategic media placement</li>
          <li>Strong digital support system</li>
          <li>Clear focus on both awareness and sales</li>
        </ul>
      </section>

      <section className="cs-ref-section" id="about">
        <p className="cs-ref-eyebrow">About Adclan</p>
        <h2>About Adclan</h2>
        <p>
          Adclan is a strategy-led marketing agency helping brands grow through:
        </p>
        <ul className="cs-ref-checklist">
          <li>Media Planning</li>
          <li>Radio Advertising</li>
          <li>Outdoor Campaigns</li>
          <li>Real Estate Marketing</li>
          <li>Website &amp; Landing Page Development</li>
        </ul>
        <div className="cs-ref-takeaway">
          <p className="q">&quot;We help brands move from visibility to conversion.&quot;</p>
        </div>
      </section>
    </CaseStudyLayout>
  );
}
