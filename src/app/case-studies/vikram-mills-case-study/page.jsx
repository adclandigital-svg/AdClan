"use client";

import CaseStudyLayout from "@/components/case-studies/CaseStudyLayout";

export default function VikramMillsCaseStudyPage() {
  return (
    <CaseStudyLayout
      breadcrumb="Vikram Mills"
      title="Vikram Mills Case Study"
      subtitle="How Adclan Built Brand Awareness Through Radio, Outdoor & Digital"
      tagline="Vikram Mills partnered with Adclan to strengthen awareness of its flagship product Chakki Atta across key North Indian markets — on radio, on the road, and online."
      tags={["FMCG", "Radio Advertising", "Outdoor Lift Branding", "Digital Landing Page"]}
      factLine="FMCG · 7 North Indian Cities · 3-Month Outdoor + Radio + Digital"
      featuredImage={{
        src: "/case-studies/vikram-mills-strips.webp",
        alt: "Vikram Mills",
      }}
      stats={[
        { count: 7, label: "Major Cities Reached" },
        { count: 3, label: "FM Radio Networks" },
        { value: "3 Months", label: "Outdoor Lift Branding" },
        { value: "₹2L/mo", label: "Outdoor Investment" },
      ]}
      navItems={[
        { id: "overview", label: "Overview" },
        { id: "client", label: "Client" },
        { id: "objectives", label: "Objectives" },
        { id: "strategy", label: "Strategy" },
        { id: "radio", label: "Radio" },
        { id: "outdoor", label: "Outdoor" },
        { id: "digital", label: "Digital" },
        { id: "results", label: "Results" },
        { id: "about", label: "About Adclan" },
      ]}
      ctaTitle="Ready to scale your FMCG brand across North India?"
    >
      <section className="cs-ref-section" id="overview">
        <p className="cs-ref-eyebrow">Overview</p>
        <h2>Building Mass Awareness for Chakki Atta</h2>
        <p>
          Vikram Mills partnered with Adclan to strengthen awareness of its
          flagship product Chakki Atta across key North Indian markets.
        </p>
        <p>
          The objective was simple but powerful: Make Vikram Mills visible to
          everyday consumers where they spend the most time — on radio, on the
          road, and online.
        </p>
        <p>
          Adclan designed a multi-channel marketing strategy combining radio
          advertising, outdoor media, and digital presence to maximize reach and
          recall.
        </p>
        <table className="cs-ref-fact-table">
          <tbody>
            <tr>
              <td>Client</td>
              <td>Vikram Mills</td>
            </tr>
            <tr>
              <td>Products</td>
              <td>Chakki Atta · Rice · Sooji</td>
            </tr>
            <tr>
              <td>FM Stations</td>
              <td>Radio Mirchi 98.3 FM · Big FM 92.7 · My FM</td>
            </tr>
            <tr>
              <td>Cities</td>
              <td>Delhi · Kanpur · Varanasi · Jaipur · Chandigarh · Jalandhar · Patiala</td>
            </tr>
            <tr>
              <td>Outdoor</td>
              <td>Lift Branding in Delhi &amp; Gurgaon (3 Months · ~₹2,00,000/mo)</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section className="cs-ref-section" id="client">
        <p className="cs-ref-eyebrow">Client Background</p>
        <h2>Household Staples at Scale</h2>
        <p>Vikram Mills is a food products company offering:</p>
        <ul className="cs-ref-checklist">
          <li>Chakki Atta</li>
          <li>Rice</li>
          <li>Sooji</li>
        </ul>
        <p>
          Their focus is on quality wheat products and household staples for
          Indian consumers. With growing competition in the FMCG food segment,
          the brand wanted to:
        </p>
        <ul className="cs-ref-pill-list">
          <li>Increase visibility</li>
          <li>Strengthen brand recall</li>
          <li>Reach consumers in multiple cities</li>
        </ul>
      </section>

      <section className="cs-ref-section" id="objectives">
        <p className="cs-ref-eyebrow">The Brief</p>
        <h2>Campaign Objectives</h2>
        <h3>Primary Objective</h3>
        <p>
          Increase brand awareness for Vikram Mills Chakki Atta across key
          markets.
        </p>
        <h3>Secondary Objectives</h3>
        <ul className="cs-ref-checklist">
          <li>Build trust through repeated brand exposure</li>
          <li>Reach mass audiences through radio and outdoor media</li>
          <li>Create a digital platform to showcase products</li>
        </ul>
      </section>

      <section className="cs-ref-section" id="strategy">
        <p className="cs-ref-eyebrow">Strategy</p>
        <h2>Adclan Strategy</h2>
        <p>
          Adclan implemented a 360° awareness campaign combining traditional and
          digital marketing channels. The campaign focused on high-frequency
          media placements in markets where FMCG consumption is strong.
        </p>
        <ul className="cs-ref-checklist">
          <li>Mass reach via radio</li>
          <li>High-visibility outdoor placements</li>
          <li>Dedicated digital landing page</li>
        </ul>
        <p>
          This ensured the brand was visible across multiple consumer
          touchpoints.
        </p>
      </section>

      <section className="cs-ref-section" id="radio">
        <p className="cs-ref-eyebrow">Broadcast Media</p>
        <h2>Radio Advertising Campaign</h2>
        <p>Adclan launched a radio campaign across major FM stations.</p>
        <div className="cs-ref-two-col">
          <div>
            <h3>Stations Used</h3>
            <ul className="cs-ref-checklist">
              <li>Radio Mirchi 98.3 FM</li>
              <li>Big FM 92.7</li>
              <li>My FM</li>
            </ul>
            <h3>Why Radio?</h3>
            <ul className="cs-ref-checklist">
              <li>High daily listenership</li>
              <li>Strong local penetration</li>
              <li>Frequent repetition improves recall</li>
            </ul>
          </div>
          <div>
            <h3>Cities Targeted</h3>
            <ul className="cs-ref-pill-list">
              <li>Delhi</li>
              <li>Kanpur</li>
              <li>Varanasi</li>
              <li>Jaipur</li>
              <li>Chandigarh</li>
              <li>Jalandhar</li>
              <li>Patiala</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="cs-ref-section" id="outdoor">
        <p className="cs-ref-eyebrow">OOH Media</p>
        <h2>Outdoor Advertising Campaign</h2>
        <table className="cs-ref-fact-table">
          <tbody>
            <tr>
              <td>Campaign Duration</td>
              <td>3 Months</td>
            </tr>
            <tr>
              <td>Locations</td>
              <td>Delhi · Gurgaon</td>
            </tr>
            <tr>
              <td>Format</td>
              <td>Lift Branding</td>
            </tr>
            <tr>
              <td>Investment</td>
              <td>Approx ₹2,00,000 per month</td>
            </tr>
          </tbody>
        </table>
        <p>
          Lift branding ensures repeated exposure as people use elevators in
          residential and commercial buildings.
        </p>
        <h3>Impact</h3>
        <ul className="cs-ref-checklist">
          <li>High visibility</li>
          <li>Repeated daily exposure</li>
          <li>Strong urban presence</li>
        </ul>
      </section>

      <section className="cs-ref-section" id="digital">
        <p className="cs-ref-eyebrow">Digital Presence</p>
        <h2>Digital Landing Page Development</h2>
        <div className="cs-ref-two-col">
          <div>
            <h3>Technologies Used</h3>
            <ul className="cs-ref-pill-list">
              <li>HTML</li>
              <li>CSS</li>
              <li>JavaScript</li>
            </ul>
            <h3>Products Highlighted</h3>
            <ul className="cs-ref-checklist">
              <li>Atta</li>
              <li>Rice</li>
              <li>Sooji</li>
            </ul>
          </div>
          <div>
            <h3>Purpose</h3>
            <ul className="cs-ref-checklist">
              <li>Explore the brand online</li>
              <li>View product categories</li>
              <li>Learn more about offerings</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="cs-ref-section" id="results">
        <p className="cs-ref-eyebrow">Results</p>
        <h2>Results &amp; Campaign Impact</h2>
        <ul className="cs-ref-checklist">
          <li>Reached audiences across 7 major cities</li>
          <li>Built mass brand awareness</li>
          <li>Established strong offline &amp; online presence</li>
        </ul>
        <h3>Why This Campaign Worked</h3>
        <ul className="cs-ref-pill-list">
          <li>High-frequency radio spots</li>
          <li>High-visibility outdoor placements</li>
          <li>Digital accessibility via landing page</li>
        </ul>
      </section>

      <section className="cs-ref-section" id="about">
        <p className="cs-ref-eyebrow">About Adclan</p>
        <h2>About Adclan</h2>
        <p>
          Adclan is a strategy-led marketing and advertising agency helping
          brands grow through:
        </p>
        <ul className="cs-ref-checklist">
          <li>Media Planning</li>
          <li>Radio Advertising</li>
          <li>Outdoor Campaigns</li>
          <li>Digital Marketing</li>
          <li>Landing Page Development</li>
        </ul>
        <div className="cs-ref-takeaway">
          <p className="q">
            &quot;We work with businesses to turn marketing ideas into
            measurable brand impact.&quot;
          </p>
        </div>
      </section>
    </CaseStudyLayout>
  );
}
