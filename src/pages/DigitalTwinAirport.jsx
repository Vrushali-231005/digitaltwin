import React from "react";
import DigitalTwinSectorTemplate from "../components/DigitalTwinSectorTemplate";

export default function DigitalTwinAirport() {
  return (
    <DigitalTwinSectorTemplate
      eyebrow="The Next Dimension of Airport Operations"
      headlineLines={["From Physical Airport to", "Digital Intelligence."]}
      subtext="Transform your airport into a 3D digital twin powered by real-time data, AI analytics and process simulation."
      heroImage="/images/airport/1.webp"
      heroImageAlt="Aerial view of airport terminal and gates with aircraft"
      heroBadges={[]}
      phases={[
        {
          number: "01", label: "Phase 01", title: "The Scan.",
          body: "We capture every detail of the airport infrastructure using LiDAR, drones and high-resolution sensors to build an accurate digital foundation.",
          ctaLabel: "Technical Specs",
          image: "/images/airport/2.webp",
          imageAlt: "Aerial view of airport terminal building and tarmac",
        },
        {
          number: "02", label: "Phase 02", title: "The Twin.",
          body: "A living digital twin that integrates real-time data from airport systems, assets and environment to monitor operations, optimize resources and enhance passenger experience.",
          ctaLabel: "Launch Interface",
          image: "/images/airport/3.webp",
          imageAlt: "3D digital twin model of an airport terminal",
        },
        {
          number: "03", label: "Phase 03", title: "The Insights.",
          body: "AI-powered analytics and simulation models help optimize passenger flow, predict delays, improve asset utilization and enhance operational efficiency across the airport.",
          ctaLabel: "ROI Calculator",
          image: "/images/airport/4.webp",
          imageAlt: "Airport Intelligence Dashboard mockup",
        },
      ]}
      simulationLabImage="/images/airport/5.webp"
      simulationLabImageAlt="Airport terminal interior with passengers"
    />
  );
}
