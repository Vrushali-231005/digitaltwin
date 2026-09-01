import React from "react";
import DigitalTwinSectorTemplate from "../components/DigitalTwinSectorTemplate";

export default function DigitalTwinOilGas() {
  return (
    <DigitalTwinSectorTemplate
      eyebrow="The Next Dimension of Oil & Gas Operations"
      headlineLines={["From Physical Infrastructure", "to Digital Intelligence."]}
      subtext="Transform your oil & gas facilities into a 3D digital twin powered by real-time data, AI analytics and process simulation."
      heroImage="/images/oil_and_gas/1.webp"
      heroImageAlt="Industrial piping at an oil and gas facility"
      heroBadges={[
        { position: "top-right", label: "Structure Health", value: "Status: Good" },
      ]}
      phases={[
        {
          number: "01", label: "Phase 01", title: "The Scan.",
          body: "We capture every detail of your oil & gas facilities using LiDAR, drones and high-resolution sensors to create an accurate digital foundation.",
          ctaLabel: "Technical Specs",
          image: "/images/oil_and_gas/2.webp",
          imageAlt: "Aerial view of an oil and gas refinery with storage tanks",
        },
        {
          number: "02", label: "Phase 02", title: "The Twin.",
          body: "A living digital twin that integrates real-time data from sensors and control systems to monitor operations, assets and environmental conditions in a seamless, interactive 3D experience.",
          ctaLabel: "Launch Interface",
          image: "/images/oil_and_gas/3.webp",
          imageAlt: "3D digital twin model of an oil and gas refinery",
        },
        {
          number: "03", label: "Phase 03", title: "The Insights.",
          body: "AI-powered analytics and simulation models help optimize production, predict equipment failures, reduce emissions and improve safety across your oil & gas operations.",
          ctaLabel: "ROI Calculator",
          image: "/images/oil_and_gas/4.webp",
          imageAlt: "Oil and Gas Intelligence Dashboard mockup",
        },
      ]}
      simulationLabImage="/images/oil_and_gas/1.webp"
      simulationLabImageAlt="Industrial piping and valves at ground level"
    />
  );
}
