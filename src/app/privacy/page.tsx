import type { Metadata } from "next";
import { PadlockDoodle } from "@/src/app/components/doodles/PageDoodles";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Learn how Dishaara collects, uses, and protects your information while navigating India's Union Territories.",
};

export default function PrivacyPolicyPage() {
  return (
    <main className="container section-spacing" role="main">
      <div className="section-header doodle-header" style={{ textAlign: "left", maxWidth: "70ch", margin: "0 auto", fontSize: "var(--text-base)" }}>
        <div>
          <h1 className="font-serif" style={{ marginBottom: "16px" }}>
            Privacy Policy
          </h1>
          <p className="lead-text">
            Effective Date: {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
          </p>
        </div>
        <PadlockDoodle />
      </div>

      <div style={{ maxWidth: "70ch", margin: "0 auto", lineHeight: 1.8, fontSize: "var(--text-base)" }}>
        <section style={{ marginBottom: "32px" }}>
          <h2 className="font-serif" style={{ fontSize: "var(--text-xl)", marginBottom: "12px", color: "var(--color-text-primary)" }}>
            1. Introduction
          </h2>
          <p>
            Welcome to Dishaara, the official smart tourism and life safety platform for India's 8 Union Territories. We are committed to protecting your personal information and your right to privacy. This Privacy Policy describes how we collect, use, and share information when you use our web application.
          </p>
        </section>

        <section style={{ marginBottom: "32px" }}>
          <h2 className="font-serif" style={{ fontSize: "var(--text-xl)", marginBottom: "12px", color: "var(--color-text-primary)" }}>
            2. Information We Collect
          </h2>
          <p>
            We strictly limit the data we collect to what is necessary for providing you with a seamless and intelligent travel experience.
          </p>
          <ul style={{ marginLeft: "20px", marginTop: "12px" }}>
            <li style={{ marginBottom: "8px" }}>
              <strong>Device and Usage Data:</strong> We automatically collect standard diagnostic and usage information (such as IP address, browser type, and interactions) to maintain application stability and performance.
            </li>
            <li style={{ marginBottom: "8px" }}>
              <strong>Local Storage:</strong> We use your browser's LocalStorage to save your preferences, theme choices, and temporary itinerary drafts. This data remains on your device.
            </li>
          </ul>
        </section>

        <section style={{ marginBottom: "32px" }}>
          <h2 className="font-serif" style={{ fontSize: "var(--text-xl)", marginBottom: "12px", color: "var(--color-text-primary)" }}>
            3. AI Disclosure (Yatra AI)
          </h2>
          <p>
            Dishaara integrates <strong>Yatra AI</strong>, an intelligent travel companion powered by Large Language Models (LLMs), to assist you with itinerary planning, tourism intelligence, and safety information.
          </p>
          <ul style={{ marginLeft: "20px", marginTop: "12px" }}>
            <li style={{ marginBottom: "8px" }}>
              When you interact with Yatra AI, your prompt inputs are processed by external AI endpoints to generate responses.
            </li>
            <li style={{ marginBottom: "8px" }}>
              We strongly advise you <strong>not</strong> to submit sensitive Personally Identifiable Information (PII) such as passport numbers, exact home addresses, or financial details into the Yatra AI chat.
            </li>
            <li style={{ marginBottom: "8px" }}>
              AI interactions are temporarily processed for the duration of your session to provide contextual travel recommendations and are not used to permanently train our foundational AI models.
            </li>
          </ul>
        </section>

        <section style={{ marginBottom: "32px" }}>
          <h2 className="font-serif" style={{ fontSize: "var(--text-xl)", marginBottom: "12px", color: "var(--color-text-primary)" }}>
            4. Third-Party Services
          </h2>
          <p>
            To deliver an immersive experience, Dishaara utilizes specific third-party services:
          </p>
          <ul style={{ marginLeft: "20px", marginTop: "12px" }}>
            <li style={{ marginBottom: "8px" }}>
              <strong>Google Maps API & OpenStreetMap:</strong> Used to render interactive 3D geospatial maps, navigation routes, and topographical features. These providers may collect IP addresses and location data subject to their respective privacy policies.
            </li>
            <li style={{ marginBottom: "8px" }}>
              <strong>Unsplash:</strong> Used to serve high-quality photographic assets of Union Territory destinations.
            </li>
          </ul>
        </section>

        <section style={{ marginBottom: "32px" }}>
          <h2 className="font-serif" style={{ fontSize: "var(--text-xl)", marginBottom: "12px", color: "var(--color-text-primary)" }}>
            5. Data Security & Storage
          </h2>
          <p>
            We implement appropriate technical and organizational security measures to protect the integrity of the tourism and safety data presented to you. User-generated itineraries and preferences are primarily stored locally on your device unless explicitly saved to an authenticated cloud vault (where applicable).
          </p>
        </section>

        <section style={{ marginBottom: "32px" }}>
          <h2 className="font-serif" style={{ fontSize: "var(--text-xl)", marginBottom: "12px", color: "var(--color-text-primary)" }}>
            6. Changes to This Privacy Policy
          </h2>
          <p>
            We may update this Privacy Policy from time to time to reflect changes in our practices or for other operational, legal, or regulatory reasons. We encourage you to review this page periodically.
          </p>
        </section>

        <section style={{ marginBottom: "32px" }}>
          <h2 className="font-serif" style={{ fontSize: "var(--text-xl)", marginBottom: "12px", color: "var(--color-text-primary)" }}>
            7. Contact Us
          </h2>
          <p>
            If you have any questions or concerns regarding this Privacy Policy or our data practices, please contact the Dishaara administrative team or utilize the National Tourist Helpline (1363).
          </p>
        </section>

        <section id="photo-credits" style={{ marginBottom: "32px" }}>
          <h2 className="font-serif" style={{ fontSize: "var(--text-xl)", marginBottom: "12px", color: "var(--color-text-primary)" }}>
            Photo credits
          </h2>
          <p>Booking page photographs, cropped from the originals:</p>
          <ul style={{ listStyle: "none", padding: 0 }}>
            {[
              ["Flights", "Alosh Bennett", "https://commons.wikimedia.org/wiki/File:Wings_to_a_dream_(3716678459).jpg", "CC BY 2.0", "https://creativecommons.org/licenses/by/2.0"],
              ["Stays", "Slyronit", "https://commons.wikimedia.org/wiki/File:House_Boats_on_Dal_Lake,_Srinagar_6.jpg", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0"],
              ["Trains", "UnpetitproleX", "https://commons.wikimedia.org/wiki/File:Indian_railways_train_in_snow_at_Hiller_station,_Jammu_and_Kashmir.jpg", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0"],
              ["Local transport", "Sumita Roy Dutta", "https://commons.wikimedia.org/wiki/File:Panning_of_vehicles_during_COVID_19_pandemic_in_Delhi_IMG_20210312_022502.jpg", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0"],
              ["Guides & experiences", "McKay Savage", "https://commons.wikimedia.org/wiki/File:India_-_Ladakh_-_Trekking_-_046_-_leaving_camp_in_the_morning_(3906546490).jpg", "CC BY 2.0", "https://creativecommons.org/licenses/by/2.0"],
              ["Temple / Darshan", "Deepak-nsk", "https://commons.wikimedia.org/wiki/File:Gopuram_(temple_tower)_of_Manakula_Vinayagar_Temple.jpg", "CC0", "https://creativecommons.org/publicdomain/zero/1.0/"]
            ].map(([label, by, source, license, licenseUrl]) => (
              <li key={label}>
                {label}: <a href={source}>{by}</a>, <a href={licenseUrl}>{license}</a>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
