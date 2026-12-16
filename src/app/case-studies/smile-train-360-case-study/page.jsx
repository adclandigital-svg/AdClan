"use client";

import CaseStudyLayout, {
  BarChart,
  DonutChart,
  PairedBars,
  VerticalBars,
} from "@/components/case-studies/CaseStudyLayout";

export default function SmileTrainCaseStudyPage() {
  return (
    <CaseStudyLayout
      breadcrumb="Smile Train 360°"
      title="Smile Train — A 360° Campaign"
      subtitle="Five Platforms. One Cause. 14M+ Impressions."
      tagline="For a global nonprofit providing free cleft surgery for children, we built a data-driven, cross-channel media strategy — meeting donors inside the apps they already use every day, from news and finance to food, music and calls."
      tags={["Moneycontrol", "Zepto", "Zomato", "Spotify", "Truecaller"]}
      factLine="Nonprofit · Multi-platform media buying · Regional + audience targeting"
      featuredImage={{
        src: "/projects/our-craft/smile-train.webp",
        alt: "Smile Train 360° Case Study",
      }}
      stats={[
        { count: 5, label: "Premium Platforms" },
        {
          count: 10.3,
          decimals: 1,
          prefix: "₹",
          suffix: "L+",
          label: "Combined Budget",
        },
        { count: 14, suffix: "M+", label: "Total Impressions" },
        { count: 64847, suffix: "+", label: "Total Clicks" },
      ]}
      navItems={[
        { id: "overview", label: "Overview" },
        { id: "platforms", label: "Platforms" },
        { id: "comparison", label: "Cross-Platform View" },
        { id: "deepdive", label: "Platform Evidence" },
        { id: "insights", label: "Audience Insights" },
        { id: "takeaway", label: "Key Takeaway" },
      ]}
      ctaTitle="Want a media mix that works this hard for your brand?"
    >
      <section className="cs-ref-section" id="overview">
        <p className="cs-ref-eyebrow">Overview</p>
        <h2>The Client &amp; The Mission</h2>
        <p>
          <strong>Smile Train</strong> is a global nonprofit dedicated to
          providing free cleft surgery and comprehensive care for children in
          need. The goal: build awareness and drive engagement among
          high-intent, donation-friendly audiences — by running targeted
          campaigns across third-party apps where reach and context work
          together.
        </p>
        <table className="cs-ref-fact-table">
          <tbody>
            <tr>
              <td>Client</td>
              <td>Smile Train</td>
            </tr>
            <tr>
              <td>Sector</td>
              <td>Nonprofit / Healthcare</td>
            </tr>
            <tr>
              <td>Approach</td>
              <td>
                Cross-channel media planning &amp; buying with regional and
                audience targeting
              </td>
            </tr>
            <tr>
              <td>Platforms</td>
              <td>Moneycontrol · Zepto · Zomato · Spotify · Truecaller</td>
            </tr>
            <tr>
              <td>Combined Budget</td>
              <td>₹10,29,900 across 5 flights</td>
            </tr>
          </tbody>
        </table>
        <div className="cs-ref-callout">
          <strong>The strategy:</strong> different platforms don&apos;t just add
          reach — they add <em>context</em>. Finance readers, food-ordering
          households, music streamers and call-screeners each met the cause at a
          different, receptive moment.
        </div>
      </section>

      <section className="cs-ref-section" id="platforms">
        <p className="cs-ref-eyebrow">Platform Deep-Dives</p>
        <h2>How Each Platform Performed</h2>

        <div className="cs-ref-platform-grid">
          <article className="cs-ref-platform-card">
            <span className="cs-ref-pc-role">Premium Publishing</span>
            <h3>Moneycontrol</h3>
            <div className="cs-ref-platform-stats">
              <div>
                <div className="v">10M+</div>
                <div className="k">Impressions</div>
              </div>
              <div>
                <div className="v">11,894</div>
                <div className="k">Clicks</div>
              </div>
              <div>
                <div className="v">0.11%</div>
                <div className="k">CTR</div>
              </div>
              <div>
                <div className="v">₹1L</div>
                <div className="k">Budget · 5 days</div>
              </div>
            </div>
            <p>
              Banners, MREC (desktop) and mobile placements on app + website.
              The <strong>320×50 banner drove 89.6% of all clicks</strong>, and
              regional targeting (Mumbai, Ahmedabad + Surat, Telangana, Andhra
              Pradesh, Delhi) maximised awareness in priority geographies.
            </p>
          </article>

          <article className="cs-ref-platform-card">
            <span className="cs-ref-pc-role">Food Delivery</span>
            <h3>Zomato</h3>
            <div className="cs-ref-platform-stats">
              <div>
                <div className="v">2.90L+</div>
                <div className="k">Impressions</div>
              </div>
              <div>
                <div className="v">5,245</div>
                <div className="k">Clicks</div>
              </div>
              <div>
                <div className="v">1.79%</div>
                <div className="k">CTR — Highest in Mix</div>
              </div>
              <div>
                <div className="v">₹3.92L</div>
                <div className="k">Budget · 8 days</div>
              </div>
            </div>
            <p>
              Static ads during everyday food-ordering moments. The{" "}
              <strong>1.79% CTR</strong> shows exceptional ad relevance — the
              best engagement rate of the entire campaign, proving contextual
              placement beats raw reach.
            </p>
          </article>

          <article className="cs-ref-platform-card">
            <span className="cs-ref-pc-role">Quick Commerce</span>
            <h3>Zepto</h3>
            <div className="cs-ref-platform-stats">
              <div>
                <div className="v">26.7L+</div>
                <div className="k">Impressions</div>
              </div>
              <div>
                <div className="v">1,961</div>
                <div className="k">Clicks</div>
              </div>
              <div>
                <div className="v">0.09%</div>
                <div className="k">CTR</div>
              </div>
              <div>
                <div className="v">₹2.39L</div>
                <div className="k">Budget · 8 days</div>
              </div>
            </div>
            <p>
              Static + video ads for brand visibility and recall. Video formats
              extended visibility beyond statics — playing the
              &quot;awareness&quot; role in the mix while other platforms drove
              engagement.
            </p>
          </article>

          <article className="cs-ref-platform-card">
            <span className="cs-ref-pc-role">Music Streaming</span>
            <h3>Spotify</h3>
            <div className="cs-ref-platform-stats">
              <div>
                <div className="v">5L+</div>
                <div className="k">Impressions</div>
              </div>
              <div>
                <div className="v">33,228</div>
                <div className="k">Clicks — Top in Mix</div>
              </div>
              <div>
                <div className="v">0.76%</div>
                <div className="k">CTR</div>
              </div>
              <div>
                <div className="v">₹1.98L</div>
                <div className="k">Budget · 25 days</div>
              </div>
            </div>
            <p>
              Image ads (₹1.36L) + video ads (₹0.62L) among urban, digital-savvy
              audiences. Spotify delivered{" "}
              <strong>more clicks than any other platform</strong> — a balanced
              visibility-plus-engagement engine for the highest-value audience.
            </p>
          </article>

          <article className="cs-ref-platform-card">
            <span className="cs-ref-pc-role">Communication</span>
            <h3>Truecaller</h3>
            <div className="cs-ref-platform-stats">
              <div>
                <div className="v">8.7L+</div>
                <div className="k">Impressions</div>
              </div>
              <div>
                <div className="v">12,519</div>
                <div className="k">Clicks</div>
              </div>
              <div>
                <div className="v">1.44%</div>
                <div className="k">CTR</div>
              </div>
              <div>
                <div className="v">₹1L</div>
                <div className="k">Budget · 20 days</div>
              </div>
            </div>
            <p>
              After-Call Screen and banner formats aimed at donation-friendly
              users. A <strong>1.44% CTR</strong> — well above display
              benchmarks — confirms precise audience targeting worked.
            </p>
          </article>
        </div>
      </section>

      <section className="cs-ref-section" id="comparison">
        <p className="cs-ref-eyebrow">Cross-Platform View</p>
        <h2>The Numbers Behind the Story</h2>

        <div className="cs-ref-viz-grid">
          <VerticalBars
            title="Impressions by Platform (millions)"
            bars={[
              {
                value: "10M+",
                height: "100%",
                label: "Moneycontrol",
                highlight: true,
              },
              { value: "26.7L", height: "26.7%", label: "Zepto" },
              { value: "8.7L", height: "8.7%", label: "Truecaller" },
              { value: "5L", height: "5%", label: "Spotify" },
              { value: "2.9L", height: "2.9%", label: "Zomato" },
            ]}
          />

          <BarChart
            title="CTR Leaderboard"
            badge="ZOMATO LED ON ENGAGEMENT"
            rows={[
              {
                name: "Zomato",
                width: "100%",
                value: "1.79%",
                variant: "win",
              },
              { name: "Truecaller", width: "80%", value: "1.44%" },
              { name: "Spotify", width: "42%", value: "0.76%" },
              { name: "Moneycontrol", width: "8%", value: "0.11%" },
              { name: "Zepto", width: "6%", value: "0.09%" },
            ]}
            source="Click-through rate by platform — context beat raw reach at every step."
          />
        </div>

        <BarChart
          title="Total Clicks by Platform"
          rows={[
            { name: "Spotify", width: "100%", value: "33,228" },
            { name: "Truecaller", width: "38%", value: "12,519" },
            { name: "Moneycontrol", width: "36%", value: "11,894" },
            { name: "Zomato", width: "16%", value: "5,245" },
            { name: "Zepto", width: "6%", value: "1,961" },
          ]}
          source="Spotify led on click volume; Zomato led on engagement rate."
        />
      </section>

      <section className="cs-ref-section" id="deepdive">
        <p className="cs-ref-eyebrow">Platform Evidence</p>
        <h2>Format, Budget &amp; Audience Splits</h2>

        <div className="cs-ref-viz-grid">
          <DonutChart
            title="Moneycontrol — Creative Split"
            centerValue="10M+"
            centerLabel="Impressions"
            segments={[
              { label: "320×50 Banner", value: 61.7, color: "#1e498b" },
              { label: "728×90 Banner", value: 23.4, color: "#3b82f6" },
              { label: "MREC (Desktop)", value: 10.5, color: "#90caf9" },
              { label: "Native", value: 4.4, color: "#cbd5e1" },
            ]}
            source="The 320×50 banner drove 89.6% of all clicks — the humble format won."
          />

          <DonutChart
            title="Budget Allocation — ₹10.3L Total"
            centerValue="₹10.3L"
            centerLabel="5 Platforms"
            segments={[
              {
                label: "Zomato",
                value: 38.1,
                color: "#1e498b",
                display: "₹3.92L",
              },
              {
                label: "Zepto",
                value: 23.2,
                color: "#3b82f6",
                display: "₹2.39L",
              },
              {
                label: "Spotify",
                value: 19.2,
                color: "#90caf9",
                display: "₹1.98L",
              },
              {
                label: "Moneycontrol",
                value: 9.7,
                color: "#cbd5e1",
                display: "₹1.00L",
              },
              {
                label: "Truecaller",
                value: 9.8,
                color: "#0f1319",
                display: "₹1.00L",
              },
            ]}
            source="Weighted toward everyday-context platforms (Zomato, Zepto) without abandoning premium publishing."
          />
        </div>

        <PairedBars
          title="Truecaller — Who Saw It vs. Who Clicked"
          badge="KEY AUDIENCE INSIGHT"
          groups={[
            {
              label: "Impressions",
              rows: [
                { name: "Male", width: "85%", variant: "male" },
                { name: "Female", width: "15%", variant: "female" },
              ],
            },
            {
              label: "Clicks",
              rows: [
                { name: "Male", width: "14%", variant: "male" },
                { name: "Female", width: "86%", variant: "female" },
              ],
            },
          ]}
          source="Impressions skewed 85% male — but 86% of clicks came from women. The audience who clicked was not the audience who was served."
        />
      </section>

      <section className="cs-ref-section" id="insights">
        <p className="cs-ref-eyebrow">Audience Insights</p>
        <h2>What the Data Told Us</h2>
        <ul className="cs-ref-checklist">
          <li>
            <strong>Context outperforms reach.</strong> Zomato&apos;s 1.79% CTR
            on everyday moments beat every pure-reach placement.
          </li>
          <li>
            <strong>Format matters more than spend.</strong> On Moneycontrol,
            the humble 320×50 banner captured 89.6% of clicks — not the flashier
            formats.
          </li>
          <li>
            <strong>The donor profile surprised us.</strong> On Truecaller,
            impressions skewed 85% male — but{" "}
            <strong>86% of clicks came from women</strong>. A clear signal for
            who actually drives donation intent.
          </li>
          <li>
            <strong>Video earns its seat.</strong> Spotify video ads helped
            deliver the campaign&apos;s largest click pool; Zepto video extended
            recall beyond statics.
          </li>
        </ul>
      </section>

      <section className="cs-ref-section" id="takeaway">
        <p className="cs-ref-eyebrow">Key Takeaway</p>
        <div className="cs-ref-takeaway">
          <p className="q">
            &quot;14M+ impressions, 64,800+ clicks, one cause — proving a
            cross-channel strategy is more than the sum of its platforms.&quot;
          </p>
          <p className="a">
            Every rupee of the ₹10.3L budget was placed where context, audience
            and format reinforced each other. That&apos;s what 360° media
            planning means at Adclan.
          </p>
        </div>
      </section>
    </CaseStudyLayout>
  );
}
