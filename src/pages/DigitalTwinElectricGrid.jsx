import React from "react";
import DigitalTwinSectorTemplate from "../components/DigitalTwinSectorTemplate";

export default function DigitalTwinElectricGrid() {
  return (
    <DigitalTwinSectorTemplate
      eyebrow="The Next Dimension of Electric Grid Operations"
      headlineLines={["From Physical Grid to", "Digital Intelligence."]}
      subtext="Transform your electric grid into a 3D digital twin powered by real-time data, AI analytics and process simulation."
      heroImage="/images/electric_grid/1.webp"
      heroImageAlt="Electric substation with transmission towers at dusk"
      heroBadges={[
        { position: "top-left", label: "Transformer T3", value: "Load: 78%" },
        { position: "top-right", label: "Voltage Level", value: "220 kV" },
        { position: "bottom-left", label: "Grid Frequency", value: "50.02 Hz" },
        { position: "bottom-center", label: "Substation S5", value: "Status: Normal" },
        { position: "bottom-right", label: "Outage Risk", value: "LOW" },
      ]}
      phases={[
        {
          number: "01", label: "Phase 01", title: "The Scan.",
          body: "We capture every detail of your electric grid infrastructure using LiDAR, drones and high-resolution sensors to create an accurate digital foundation.",
          ctaLabel: "Technical Specs",
          image: "/images/electric_grid/2.webp",
          imageAlt: "Aerial view of electrical transmission towers and substation",
        },
        {
          number: "02", label: "Phase 02", title: "The Twin.",
          body: "A living digital twin that integrates real-time data from grid assets, SCADA and IoT devices to monitor performance, predict outages and optimize operations in a seamless, interactive 3D experience.",
          ctaLabel: "Launch Interface",
          image: "/images/electric_grid/3.webp",
          imageAlt: "3D digital twin model of an electric grid substation",
        },
        {
          number: "03", label: "Phase 03", title: "The Insights.",
          body: "AI-powered analytics and simulation models help predict demand, prevent outages, optimize resource allocation and improve grid reliability and efficiency.",
          ctaLabel: "ROI Calculator",
          image: "/images/electric_grid/4.webp",
          imageAlt: "Electric Grid Intelligence Dashboard mockup",
        },
      ]}
      simulationLabImage="/images/electric_grid/5.webp"
      simulationLabImageAlt="Electrical substation behind a chain-link fence at sunset"
    />
  );
}
