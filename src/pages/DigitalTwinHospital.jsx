import React from "react";
import DigitalTwinSectorTemplate from "../components/DigitalTwinSectorTemplate";

export default function DigitalTwinHospital() {
  return (
    <DigitalTwinSectorTemplate
      eyebrow="The Next Dimension in Hospital Intelligence"
      headlineLines={["From Data to Decisions.", "Smarter Hospitals. Better", "Outcomes."]}
      subtext="Unify clinical, operational and environmental data to optimize performance, enhance patient care and drive better outcomes."
      heroImage="/images/hospital/1.webp"
      heroImageAlt="Modern hospital building exterior with palm trees at sunset"
      heroBadges={[]}
      phases={[
        {
          number: "01", label: "Phase 01", title: "The Scan.",
          body: "We aggregate data from EHR, IoT devices, medical equipment, and sensors to build a real-time digital foundation of your hospital.",
          ctaLabel: "Technical Specs",
          image: "/images/hospital/2.webp",
          imageAlt: "Hospital building exterior with ambulance bay",
        },
        {
          number: "02", label: "Phase 02", title: "The Twin.",
          body: "We create a dynamic digital twin of your hospital to simulate operations, optimize workflows and test scenarios in a risk-free environment.",
          ctaLabel: "Launch Interface",
          image: "/images/hospital/3.webp",
          imageAlt: "3D digital twin model of a hospital campus",
        },
        {
          number: "03", label: "Phase 03", title: "The Insights.",
          body: "AI-powered analytics turn hospital data into actionable insights to improve care quality, reduce costs and save lives.",
          ctaLabel: "ROI Calculator",
          image: "/images/hospital/4.webp",
          imageAlt: "Hospital Intelligence Dashboard mockup",
        },
      ]}
      simulationLabImage="/images/hospital/5.webp"
      simulationLabImageAlt="Hospital corridor with medical staff and a patient bed"
      simulationLabLocation="LONDON-FLAGSHIP-ALPHA"
    />
  );
}
