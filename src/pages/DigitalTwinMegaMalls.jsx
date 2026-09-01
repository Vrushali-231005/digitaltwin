import React from "react";
import DigitalTwinSectorTemplate from "../components/DigitalTwinSectorTemplate";

export default function DigitalTwinMegaMalls() {
  return (
    <DigitalTwinSectorTemplate
      eyebrow="The Next Dimension of Mega Mall & Mixed-Use Operations"
      headlineLines={["From Physical Mega Mall &", "Mixed-Use to Digital Intelligence."]}
      subtext="Transform your mega malls and mixed-use developments into a 3D digital twin powered by real-time data, AI analytics and process simulation."
      heroImage="/images/platform/5.webp"
      heroImageAlt="Multi-level shopping mall interior with retail storefronts"
      heroBadges={[
        { position: "top-right", label: "Structure Health", value: "Status: Good" },
      ]}
      phases={[
        {
          number: "01", label: "Phase 01", title: "The Scan.",
          body: "We capture every detail of your mega mall and mixed-use assets using LiDAR, drones and high-resolution sensors to create an accurate digital foundation.",
          ctaLabel: "Technical Specs",
          image: "/images/platform/2.webp",
          imageAlt: "Aerial view of a mixed-use retail complex",
        },
        {
          number: "02", label: "Phase 02", title: "The Twin.",
          body: "A living digital twin that integrates real-time data from IoT devices to monitor operations, optimize resources and enhance visitor, tenant and resident experiences.",
          ctaLabel: "Launch Interface",
          image: "/images/platform/3.webp",
          imageAlt: "3D digital twin model of a mega mall complex",
        },
        {
          number: "03", label: "Phase 03", title: "The Insights.",
          body: "AI-powered analytics and simulation models help optimize occupancy, predict foot traffic, enhance tenant performance and improve safety across your mega mall and mixed-use portfolio.",
          ctaLabel: "ROI Calculator",
          image: "/images/platform/4.webp",
          imageAlt: "Mega Mall and Mixed-Use Operations Dashboard mockup",
        },
      ]}
      simulationLabImage="/images/platform/1.webp"
      simulationLabImageAlt="Interior escalators of a mega mall with neon lighting"
    />
  );
}
