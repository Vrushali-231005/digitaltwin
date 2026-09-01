import React from "react";
import DigitalTwinSectorTemplate from "./DigitalTwinSectorTemplate";

export default function DigitalTwinTransportation() {
  return (
    <DigitalTwinSectorTemplate
      eyebrow="The Next Dimension of Transportation"
      headlineLines={["From Physical Network to", "Digital Intelligence."]}
      subtext="Transform your transportation infrastructure into a 3D digital twin powered by real-time data, AI analytics and simulation."
      heroImage="/images/bridge_digital_twin/1.webp"
      heroImageAlt="Tram running through a city skyline"
      heroBadges={[
        { position: "top-right", label: "Structure Health", value: "Status: Good" },
      ]}
      phases={[
        {
          number: "01", label: "Phase 01", title: "The Scan.",
          body: "We capture roadways, bridges, tunnels and transport assets using LiDAR, drones and high-resolution sensors to create an accurate digital foundation.",
          ctaLabel: "Technical Specs",
          image: "/images/bridge_digital_twin/2.webp",
          imageAlt: "Aerial view of a highway interchange",
        },
        {
          number: "02", label: "Phase 02", title: "The Twin.",
          body: "A living digital twin that integrates real-time data from traffic sensors, cameras, weather stations and transport systems to monitor and manage operations in a seamless, interactive 3D experience.",
          ctaLabel: "Launch Interface",
          image: "/images/bridge_digital_twin/3.webp",
          imageAlt: "3D digital twin model of city infrastructure",
        },
        {
          number: "03", label: "Phase 03", title: "The Insights.",
          body: "AI-powered analytics and simulation models help predict congestion, optimize routes, maintain assets proactively and improve safety across the transportation network.",
          ctaLabel: "ROI Calculator",
          image: "/images/bridge_digital_twin/4.webp",
          imageAlt: "Transportation intelligence dashboard",
        },
      ]}
      simulationLabImage="/images/bridge_digital_twin/5.webp"
      simulationLabImageAlt="Traffic simulation on a highway at sunset"
    />
  );
}
