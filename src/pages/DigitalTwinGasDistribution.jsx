import React from "react";
import DigitalTwinSectorTemplate from "../components/DigitalTwinSectorTemplate";

export default function DigitalTwinGasDistribution() {
  return (
    <DigitalTwinSectorTemplate
      eyebrow="The Next Dimension of Gas Distribution Operations"
      headlineLines={["From Physical Gas Network to", "Digital Intelligence."]}
      subtext="Transform your gas distribution network into a 3D digital twin powered by real-time data, AI analytics and process simulation."
      heroImage="/images/gas_digitaltwin/1.webp"
      heroImageAlt="Gas distribution plant with storage tanks and piping"
      heroBadges={[
        { position: "top-left", label: "Network Pressure", value: "42.6 PSI" },
        { position: "top-center", label: "Station Status", value: "All Stations Online" },
        { position: "top-right", label: "Leak Detection", value: "0 Active Alerts" },
        { position: "mid-right", label: "Valve Status", value: "92% Open" },
        { position: "bottom-left", label: "Flow Rate", value: "12.8 MMSCFD" },
      ]}
      phases={[
        {
          number: "01", label: "Phase 01", title: "The Scan.",
          body: "We capture every detail of your gas distribution network using LiDAR, drones and high-resolution sensors to create an accurate digital foundation.",
          ctaLabel: "Technical Specs",
          image: "/images/gas_digitaltwin/2.webp",
          imageAlt: "Gas distribution facility buildings and piping",
        },
        {
          number: "02", label: "Phase 02", title: "The Twin.",
          body: "A living digital twin that integrates real-time data from SCADA, sensors and IoT devices to monitor pressure, flow, leaks and asset health across your gas network.",
          ctaLabel: "Launch Interface",
          image: "/images/gas_digitaltwin/3.webp",
          imageAlt: "3D digital twin model of a gas distribution facility",
        },
        {
          number: "03", label: "Phase 03", title: "The Insights.",
          body: "AI-powered analytics and simulation models help you predict leaks, balance supply and demand, optimize maintenance and ensure safe, reliable gas delivery.",
          ctaLabel: "ROI Calculator",
          image: "/images/gas_digitaltwin/4.webp",
          imageAlt: "Gas Distribution Operations Dashboard mockup",
        },
      ]}
      simulationLabImage="/images/gas_digitaltwin/5.webp"
      simulationLabImageAlt="Gas processing plant piping at ground level"
    />
  );
}
