import React from "react";
import DigitalTwinSectorTemplate from "../components/DigitalTwinSectorTemplate";

export default function DigitalTwinBridgesStructures() {
  return (
    <DigitalTwinSectorTemplate
      eyebrow="The Next Dimension of Bridges & Structures"
      headlineLines={["From Physical Infrastructure", "to Digital Intelligence."]}
      subtext="Transform your bridges and structures into a 3D digital twin powered by real-time data, AI analytics and simulation."
      heroImage="/images/bridge_digital_twin/1.webp"
      heroImageAlt="Cable-stayed bridge against a city skyline"
      heroBadges={[
        { position: "top-right", label: "Structure Health", value: "Status: Good" },
      ]}
      phases={[
        {
          number: "01", label: "Phase 01", title: "The Scan.",
          body: "We capture every detail of bridges and structures using LiDAR, drones and high-resolution sensors. The data forms a precise digital foundation of your asset.",
          ctaLabel: "Technical Specs",
          image: "/images/bridge_digital_twin/2.webp",
          imageAlt: "Aerial view of a cable-stayed bridge with city skyline",
        },
        {
          number: "02", label: "Phase 02", title: "The Twin.",
          body: "A living digital twin that integrates real-time data from sensors, cameras and IoT devices to monitor the structure's condition, performance and environment in a seamless, interactive 3D experience.",
          ctaLabel: "Launch Interface",
          image: "/images/bridge_digital_twin/3.webp",
          imageAlt: "3D digital twin model of a cable-stayed bridge",
        },
        {
          number: "03", label: "Phase 03", title: "The Insights.",
          body: "AI-powered analytics and simulation models help predict failures, optimize maintenance, plan rehabilitation and improve safety and lifespan of your structures.",
          ctaLabel: "ROI Calculator",
          image: "/images/bridge_digital_twin/4.webp",
          imageAlt: "Bridges and Structures Intelligence Dashboard mockup",
        },
      ]}
      simulationLabImage="/images/bridge_digital_twin/5.webp"
      simulationLabImageAlt="Arched bridge over water at dusk"
    />
  );
}
