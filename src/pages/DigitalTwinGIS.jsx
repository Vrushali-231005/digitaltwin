import React from "react";
import DigitalTwinSectorTemplate from "../components/DigitalTwinSectorTemplate";

export default function DigitalTwinGIS() {
  return (
    <DigitalTwinSectorTemplate
      eyebrow="The Next Dimension in Geospatial Intelligence"
      headlineLines={["From Geospatial Data &", "Imagery to Actionable", "Intelligence."]}
      subtext="Transform raw geospatial data into real-world intelligence and 3D insights. Powered by AI, analytics and our unified geospatial platform."
      heroImage="/images/platform/2.webp"
      heroImageAlt="Aerial view of highway interchange with colored land-use overlays"
      heroBadges={[
        { position: "top-left", label: "Land Use Mapping", value: "Up to date" },
        { position: "top-right", label: "Change Detection", value: "AI-Powered" },
        { position: "bottom-left", label: "Infrastructure", value: "Monitoring" },
      ]}
      phases={[
        {
          number: "01", label: "Phase 01", title: "The Scan.",
          body: "We aggregate and process satellite imagery, aerial data, LiDAR and IoT feeds to build high-accuracy geospatial datasets and digital twins.",
          ctaLabel: "Technical Specs",
          image: "/images/platform/1.webp",
          imageAlt: "Aerial view of highway interchange with roundabouts",
        },
        {
          number: "02", label: "Phase 02", title: "The Twin.",
          body: "We convert geospatial data into intelligent 2D/3D maps and digital twins that deliver real-world context and measurable operational insights.",
          ctaLabel: "Launch Interface",
          image: "/images/platform/3.webp",
          imageAlt: "3D digital twin model of a city with highway interchanges",
        },
        {
          number: "03", label: "Phase 03", title: "The Insights.",
          body: "AI-powered analytics and spatial models turn data into actionable intelligence for better decisions, faster.",
          ctaLabel: "ROI Calculator",
          image: "/images/platform/4.webp",
          imageAlt: "Geospatial Intelligence Dashboard mockup",
        },
      ]}
      simulationLabImage="/images/platform/5.webp"
      simulationLabImageAlt="Aerial view of city highway interchange at sunset"
      simulationLabLocation="LONDON-FLAGSHIP-ALPHA"
    />
  );
}
