import React from "react";
import DigitalTwinSectorTemplate from "../components/DigitalTwinSectorTemplate";

export default function DigitalTwinWarehouse() {
  return (
    <DigitalTwinSectorTemplate
      eyebrow="The Next Dimension of Warehouse Operations"
      headlineLines={["From Physical Warehouse to", "Digital Intelligence."]}
      subtext="Turn your warehouse into a smart, connected, and intelligent ecosystem. Real-time data, AI analytics and digital twin simulation."
      heroImage="/images/warehouse/1.webp"
      heroImageAlt="Warehouse loading dock with trucks and pallets"
      heroBadges={[]}
      phases={[
        {
          number: "01", label: "Phase 01", title: "The Scan.",
          body: "We capture every inch of your warehouse using LiDAR, cameras and IoT sensors. The data becomes the foundation of your digital twin.",
          ctaLabel: "Technical Specs",
          image: "/images/warehouse/2.webp",
          imageAlt: "LiDAR scan visualization inside a warehouse aisle",
        },
        {
          number: "02", label: "Phase 02", title: "The Twin.",
          body: "A living digital replica that mirrors real-time inventory, equipment, people movement, and environment inside your warehouse.",
          ctaLabel: "Launch Interface",
          image: "/images/warehouse/3.webp",
          imageAlt: "3D digital twin model of a warehouse interior",
        },
        {
          number: "03", label: "Phase 03", title: "The Insights.",
          body: "AI-powered analytics turn real-time data into actionable insights. Optimize space, improve throughput, reduce downtime and increase operational efficiency.",
          ctaLabel: "ROI Calculator",
          image: "/images/warehouse/4.webp",
          imageAlt: "Warehouse Overview Dashboard mockup",
        },
      ]}
      simulationLabImage="/images/warehouse/5.webp"
      simulationLabImageAlt="Warehouse racking aisle stocked with pallets"
      simulationLabLocation="LONDON-FLAGSHIP-ALPHA"
    />
  );
}
