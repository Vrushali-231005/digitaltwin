import React from "react";
import DigitalTwinSectorTemplate from "../components/DigitalTwinSectorTemplate";

export default function DigitalTwinRetail() {
  return (
    <DigitalTwinSectorTemplate
      eyebrow="The Next Dimension of Retail"
      headlineLines={["From Physical Retail to", "Digital Intelligence."]}
      subtext="Transform your retail environment into a 3D scanned digital twin powered by real-time analytics and predictive modeling."
      heroImage="/images/platform/3.webp"
      heroImageAlt="Interior of a shopping mall with escalators"
      heroBadges={[]}
      phases={[
        {
          number: "01", label: "Phase 01", title: "The Scan.",
          body: "We utilize military-grade LiDAR and high-resolution photogrammetry to capture every millimeter of your facility. Our scanning process is non-intrusive, creating a dense point-cloud that serves as the immutable foundation of your digital ecosystem.",
          ctaLabel: "Technical Specs",
          image: "/images/platform/2.webp",
          imageAlt: "Aerial view of a retail center at dusk",
        },
        {
          number: "02", label: "Phase 02", title: "The Twin.",
          body: "Beyond a static model, the Twin is a living breathing organism. It integrates with your existing IoT sensors to display real-time data overlays—from temperature fluctuations to current occupancy—all within a seamless, interactive 3D web interface.",
          ctaLabel: "Launch Interface",
          image: "/images/platform/4.webp",
          imageAlt: "3D digital twin model of a retail complex",
        },
        {
          number: "03", label: "Phase 03", title: "The Insights.",
          body: "Translate spatial data into business growth. Our proprietary analytics engine identifies \"cold zones\" in your layout, predicts future energy consumption based on weather patterns, and optimizes tenant placement through simulated traffic routing.",
          ctaLabel: "ROI Calculator",
          image: "/images/platform/6.webp",
          imageAlt: "Retail Operations Dashboard mockup",
        },
      ]}
      simulationLabImage="/images/platform/5.webp"
      simulationLabImageAlt="3D render of a shopping mall exterior"
    />
  );
}
