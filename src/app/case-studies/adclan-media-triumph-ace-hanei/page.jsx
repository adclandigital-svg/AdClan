"use client";

import CaseStudyLayout, {
  BarChart,
  DonutChart,
} from "@/components/case-studies/CaseStudyLayout";

export default function AceGroupInshortsCaseStudyPage() {
  return (
    <CaseStudyLayout
      breadcrumb="ACE Group × Inshorts"
      title="ACE Group × Inshorts"
      subtitle="Reaching India's Readers Where They Actually Read"
      tagline="A high-impact app-ads campaign built to maximise reach and visibility for a leading real estate brand — inside the news feed millions check every day."
      tags={["Media Planning & Buying", "App Advertising", "Awareness"]}
      factLine="Real Estate · Inshorts · Sticky Ads + Interstitials · 9 Days"
      featuredImage={{
        src: "/case-studies/ace.webp",
        alt: "ACE Group Case Study",
      }}
      stats={[
        { count: 700000, prefix: "₹", label: "Campaign Budget" },
        {
          count: 26.7,
          decimals: 1,
          suffix: "L+",
          label: "Total Impressions",
        },
        { count: 12275, suffix: "+", label: "Total Clicks" },
        {
          count: 0.46,
          decimals: 2,
          suffix: "%",
          label: "CTR — Above Industry Avg",
        },
      ]}
      navItems={[
        { id: "overview", label: "Overview" },
        { id: "strategy", label: "Strategy" },
        { id: "execution", label: "Execution" },
        { id: "results", label: "Results" },
        { id: "formats", label: "Format Analysis" },
        { id: "takeaway", label: "Key Takeaway" },
      ]}
      ctaTitle="Want your brand in front of India's most-engaged readers?"
    >
      <section className="cs-ref-section" id="overview">
        <p className="cs-ref-eyebrow">Overview</p>
        <h2>The Client</h2>
        <p>
          <strong>ACE Group</strong> is a leading organisation committed to
          fulfilling aspirations through innovative services and solutions in
          real estate. The brief: maximise digital reach and visibility where
          high-intent audiences spend their daily reading time.
        </p>
        <table className="cs-ref-fact-table">
          <tbody>
            <tr>
              <td>Client</td>
              <td>ACE Group</td>
            </tr>
            <tr>
              <td>Industry</td>
              <td>Real Estate</td>
            </tr>
            <tr>
              <td>Platform</td>
              <td>Inshorts — news aggregation app</td>
            </tr>
            <tr>
              <td>Ad Formats</td>
              <td>Sticky Ads &amp; Interstitial Ads</td>
            </tr>
            <tr>
              <td>Budget · Duration</td>
              <td>₹7,00,000 · 9 days</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section className="cs-ref-section" id="strategy">
        <p className="cs-ref-eyebrow">Strategy</p>
        <h2>Objective &amp; Approach</h2>
        <p>
          Build awareness and engagement for ACE Group through high-visibility
          app ads on Inshorts — a platform where users are already in
          &quot;content consumption&quot; mode. We deployed two complementary
          formats:
        </p>
        <ul className="cs-ref-pill-list">
          <li>Sticky Ads — persistent visibility while users scroll</li>
          <li>Interstitial Ads — full-screen, attention-commanding placements</li>
        </ul>
      </section>

      <section className="cs-ref-section" id="execution">
        <p className="cs-ref-eyebrow">Execution</p>
        <h2>How It Ran</h2>
        <ul className="cs-ref-checklist">
          <li>9-day high-intensity flight across Inshorts inventory</li>
          <li>
            ₹7,00,000 budget deployed across sticky + interstitial placements
          </li>
          <li>
            Continuous monitoring of delivery split between the two formats
          </li>
        </ul>
      </section>

      <section className="cs-ref-section" id="results">
        <p className="cs-ref-eyebrow">Results</p>
        <h2>Results &amp; Impact</h2>
        <div className="cs-ref-funnel">
          <div className="cs-ref-f-step">
            <div className="fv">₹7,00,000</div>
            <div className="fk">Budget · 9 Days</div>
          </div>
          <div className="cs-ref-f-arrow">→</div>
          <div className="cs-ref-f-step">
            <div className="fv">26.7L+</div>
            <div className="fk">Impressions</div>
          </div>
          <div className="cs-ref-f-arrow">→</div>
          <div className="cs-ref-f-step">
            <div className="fv">12,275+</div>
            <div className="fk">Clicks</div>
          </div>
          <div className="cs-ref-f-arrow">→</div>
          <div className="cs-ref-f-step">
            <div className="fv">0.46%</div>
            <div className="fk">CTR</div>
          </div>
        </div>
        <ul className="cs-ref-checklist">
          <li>
            <strong>26.7+ lakh impressions</strong> delivered in 9 days
          </li>
          <li>
            <strong>12,275+ clicks</strong> driven to ACE Group&apos;s digital
            properties
          </li>
          <li>
            <strong>0.46% overall CTR</strong> — higher than the industry average
            for display ads
          </li>
          <li>
            Interstitials emerged as the clear top performer:{" "}
            <strong>90.2% of all clicks</strong> at a <strong>0.66% CTR</strong>
          </li>
        </ul>
        <div className="cs-ref-callout">
          Successfully maximised ACE Group&apos;s digital visibility — and
          proved interstitial placements as the most effective format for driving
          traffic in the news-app environment.
        </div>
      </section>

      <section className="cs-ref-section" id="formats">
        <p className="cs-ref-eyebrow">Format Analysis</p>
        <h2>The Numbers Behind the Story</h2>
        <div className="cs-ref-viz-grid">
          <DonutChart
            title="Impression Distribution"
            centerValue="26.7L+"
            centerLabel="Impressions"
            segments={[
              { label: "Interstitial Ads", value: 62.5, color: "#1e498b" },
              { label: "Sticky Ads", value: 37.5, color: "#90caf9" },
            ]}
          />
          <DonutChart
            title="Click Distribution"
            centerValue="12,275+"
            centerLabel="Clicks"
            segments={[
              { label: "Interstitial Ads", value: 90.2, color: "#1e498b" },
              { label: "Sticky Ads", value: 9.8, color: "#90caf9" },
            ]}
          />
        </div>
        <p className="cs-ref-chart-source">
          Sticky ads bought reach; interstitials bought attention. Two-thirds of
          impressions went to interstitials — but they captured nine in every
          ten clicks, at a 0.66% CTR.
        </p>

        <BarChart
          title="CTR vs. Industry Benchmark"
          badge="ABOVE BENCHMARK"
          rows={[
            {
              name: "ACE Group Campaign",
              width: "92%",
              value: "0.46%",
              variant: "win",
            },
            {
              name: "Industry Avg (Display)",
              width: "70%",
              value: "~0.35%",
              variant: "bench",
            },
          ]}
          source="Source: Inshorts campaign performance report — ACE Group × Adclan Media, 9-day flight. Industry benchmark: average display CTR."
        />
      </section>

      <section className="cs-ref-section" id="takeaway">
        <p className="cs-ref-eyebrow">Key Takeaway</p>
        <div className="cs-ref-takeaway">
          <p className="q">
            &quot;Reach buys eyeballs. The right format buys clicks.&quot;
          </p>
          <p className="a">
            A ₹7L investment returned 26.7L+ impressions and 12,275+ engaged
            clicks — because the media mix was engineered around how users
            behave inside the app, not just how many of them there are.
          </p>
        </div>
      </section>
    </CaseStudyLayout>
  );
}
