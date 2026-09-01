import React from "react";
import DigitalTwinSectorTemplate from "../components/DigitalTwinSectorTemplate";

export default function DigitalTwinWaterUtilities() {
  return (
    <DigitalTwinSectorTemplate
      eyebrow="The Next Dimension of Water Utility Operations"
      headlineLines={["From Physical Infrastructure", "to Digital Intelligence."]}
      subtext="Transform your water utility systems into a 3D digital twin powered by real-time data, AI analytics and process simulation."
      heroImage="/images/water_utility/1.webp"
      heroImageAlt="Large dam releasing water"
      heroBadges={[
        { position: "top-left", label: "Water Quality", value: "Status: Good" },
      ]}
      phases={[
        {
          number: "01", label: "Phase 01", title: "The Scan.",
          body: "We capture every detail of your water infrastructure using LiDAR, drones and high-resolution sensors to create an accurate digital foundation.",
          ctaLabel: "Technical Specs",
          image: "/images/water_utility/2.webp",
          imageAlt: "Aerial view of a dam and reservoir",
        },
        {
          number: "02", label: "Phase 02", title: "The Twin.",
          body: "A living digital twin that integrates real-time data from sensors, SCADA and IoT devices to monitor water systems, operations and environmental conditions in a seamless, interactive 3D experience.",
          ctaLabel: "Launch Interface",
          image: "/images/water_utility/3.webp",
          imageAlt: "3D digital twin model of a dam and reservoir",
        },
        {
          number: "03", label: "Phase 03", title: "The Insights.",
          body: "AI-powered analytics and simulation models help optimize treatment processes, predict system failures, reduce water loss and improve operational efficiency.",
          ctaLabel: "ROI Calculator",
          image: "/images/water_utility/4.webp",
          imageAlt: "Water Utilities Intelligence Dashboard mockup",
        },
      ]}
      simulationLabImage="/images/water_utility/1.webp"
      simulationLabImageAlt="Aerial view of dam and reservoir at sunset"
    />
  );
}
