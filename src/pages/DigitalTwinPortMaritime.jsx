import React from "react";
import DigitalTwinSectorTemplate from "../components/DigitalTwinSectorTemplate";

export default function DigitalTwinPortMaritime() {
  return (
    <DigitalTwinSectorTemplate
      eyebrow="The Next Dimension of Port Operations"
      headlineLines={["From Physical Port to", "Digital Intelligence."]}
      subtext="Transform your port environment into a 3D semantic twin powered by real-time data, AI analytics and process simulation."
      heroImage="/images/port_digitaltwin/1.webp"
      heroImageAlt="Aerial view of a shipping port with container cranes and cargo ships"
      heroBadges={[
        { position: "top-right", label: "Structure Health", value: "Status: Good" },
      ]}
      phases={[
        {
          number: "01", label: "Phase 01", title: "The Scan.",
          body: "We capture every asset, equipment, berth and yard operation using LiDAR, drones and IoT sensors. The data becomes the foundation of your digital ecosystem.",
          ctaLabel: "Technical Specs",
          image: "/images/port_digitaltwin/2.webp",
          imageAlt: "Container ship being loaded by cranes at a port",
        },
        {
          number: "02", label: "Phase 02", title: "The Twin.",
          body: "A living digital replica that integrates real-time data from equipment, cargo, vessels, and people. Monitor operations, assets and environment in a seamless, interactive 3D experience.",
          ctaLabel: "Launch Interface",
          image: "/images/port_digitaltwin/3.webp",
          imageAlt: "3D digital twin model of a shipping port with cranes",
        },
        {
          number: "03", label: "Phase 03", title: "The Insights.",
          body: "Turn operational data into actionable intelligence. AI and simulation models help optimize berth planning, yard utilization, equipment productivity and cargo flow while predicting issues before they happen.",
          ctaLabel: "ROI Calculator",
          image: "/images/port_digitaltwin/4.webp",
          imageAlt: "Ports and Maritime Intelligence Dashboard mockup",
        },
      ]}
      simulationLabImage="/images/port_digitaltwin/5.webp"
      simulationLabImageAlt="Container crane loading a cargo ship at dusk"
    />
  );
}
