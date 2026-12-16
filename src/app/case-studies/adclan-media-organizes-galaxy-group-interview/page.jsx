"use client";

import CaseStudyLayout from "@/components/case-studies/CaseStudyLayout";

export default function GalaxyInterviewCaseStudyPage() {
  return (
    <CaseStudyLayout
      breadcrumb="Galaxy Group Interview"
      title="Adclan Media Organizes Galaxy Group Interview"
      subtitle="Redefining Corporate Communication & Real Estate Media Engagement"
      tagline="An exclusive media interview for Galaxy Group / Sawasdee Group hosted by RJ Saatvik Arora alongside Managing Director Mr. Sheetal Kumar Agrawalla."
      tags={["PR & Media", "Corporate Communication", "Real Estate", "RJ Hosting"]}
      factLine="Real Estate PR · 4 October 2024 · Galaxy Group / Sawasdee Group"
      featuredImage={{
        src: "https://adclan.in/wp-content/uploads/2024/10/sdfaa.jpg",
        alt: "Adclan Media owner Sandeep Dubey with Sheetal Kumar Agrawalla",
      }}
      stats={[
        { value: "4 Oct 2024", label: "Exclusive Media Event" },
        { value: "RJ Saatvik", label: "Media Host" },
        { value: "Sawasdee", label: "Featured Developments" },
        { value: "Delhi NCR", label: "Investor & Buyer Reach" },
      ]}
      navItems={[
        { id: "introduction", label: "Introduction" },
        { id: "communication", label: "Corporate Communication" },
        { id: "realestate", label: "Real Estate Engagement" },
        { id: "interview", label: "High-Profile Interviews" },
        { id: "solutions", label: "Pioneering Solutions" },
        { id: "future", label: "Future Partnerships" },
        { id: "conclusion", label: "Conclusion" },
      ]}
      ctaTitle="Want high-profile media coverage for your real estate brand?"
    >
      <section className="cs-ref-section" id="introduction">
        <p className="cs-ref-eyebrow">Introduction</p>
        <h2>Exclusive Media Collaboration</h2>
        <p>
          In this most recent call on 4 October 2024 Adclan Media Services
          Private Limited, famous for its original media strategies and
          successful advertising campaigns, arranged an exclusive scoop for
          Galaxy Group / Sawasdee Group.
        </p>
        <p>
          The energetic RJ Saatvik Arora entirely hosted the event together with
          the Galaxy Group upper management including Mr. Sheetal Kumar
          Agrawalla, Managing Director of Galaxy Group / Sawasdee Group.
        </p>
      </section>

      <section className="cs-ref-section" id="communication">
        <p className="cs-ref-eyebrow">Media Strategy</p>
        <h2>Adclan Media : Redefining Corporate Communication</h2>
        <p>
          One prominent reason why this interview was successful can be
          attributed to Adclan Media’s content creation capabilities. As one of
          the top-notch media services providers, Adclan specializes in various
          industries like real estate, reaching out to multiple audiences with
          the right message.
        </p>
        <p>
          Such competencies allow them to combine the art of storytelling and
          addressing business aspects, which is why they conducted this
          interview with Galaxy Group.
        </p>
      </section>

      <section className="cs-ref-section" id="realestate">
        <p className="cs-ref-eyebrow">Sector Expertise</p>
        <h2>Adclan Media Approach to Real Estate Media Engagement</h2>
        <p>
          One distinguishing feature of Adclan Media is the industry expertise
          in the sectors it operates, notably the real estate sector.
        </p>
        <p>
          In the case of the Galaxy Group, Adclan created an interview scenario
          where Sawasdee Group projects were highlighted while also providing
          insights about real estate trends in Delhi NCR.
        </p>
        <img
          src="https://adclan.in/wp-content/uploads/2024/10/WhatsApp-Image-2024-10-07-at-10.20.01-AM-1.jpeg"
          alt="Sheetal Kumar Agrawalla with RJ Saatvik Arora"
          style={{
            width: "100%",
            height: "auto",
            borderRadius: "12px",
            marginTop: "16px",
            display: "block",
          }}
        />
      </section>

      <section className="cs-ref-section" id="interview">
        <p className="cs-ref-eyebrow">Credibility</p>
        <h2>Elevating Brand Presence through High-Profile Interviews</h2>
        <p>
          Adclan’s decision to let RJ Saatvik Arora host the interview
          demonstrates their approach to connecting brands with credible media
          personalities.
        </p>
        <p>
          His engaging questioning style made the discussion informative and
          interesting, helping audiences understand the vision of Galaxy Group
          and the evolving real estate market.
        </p>
      </section>

      <section className="cs-ref-section" id="solutions">
        <p className="cs-ref-eyebrow">Capabilities</p>
        <h2>Pioneering Media Solutions for the Real Estate Sector</h2>
        <p>
          One key reason why Adclan Media stands out is its ability to provide
          industry-specific media solutions.
        </p>
        <p>
          For the real estate sector, Adclan produces content that not only
          promotes projects but also educates investors and buyers about market
          opportunities.
        </p>
      </section>

      <section className="cs-ref-section" id="future">
        <p className="cs-ref-eyebrow">Outlook</p>
        <h2>Future of Media and Real Estate Partnerships</h2>
        <p>
          As the real estate market in Delhi NCR continues to evolve, strategic
          media partnerships will play a crucial role.
        </p>
        <p>
          Adclan’s creative approach and market intelligence help brands connect
          with audiences through meaningful communication and storytelling.
        </p>
      </section>

      <section className="cs-ref-section" id="conclusion">
        <p className="cs-ref-eyebrow">Key Takeaway</p>
        <h2>Conclusion</h2>
        <div className="cs-ref-takeaway">
          <p className="q">
            &quot;Real estate companies in Delhi NCR are gaining momentum through
            strategic media collaborations with Adclan.&quot;
          </p>
        </div>
      </section>
    </CaseStudyLayout>
  );
}
