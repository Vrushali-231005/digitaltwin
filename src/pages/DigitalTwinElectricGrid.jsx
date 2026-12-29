import React from "react";
import DigitalTwinSectorTemplate from "../components/DigitalTwinSectorTemplate";
import SimulationCard from "../components/SimulationCard";
import { SECTOR_CONTENT } from "../constants/sectorContent";

export default function DigitalTwinElectricGrid() {
  const content = SECTOR_CONTENT["electric-grid"];
  return (
    <DigitalTwinSectorTemplate
      sectorId="electric-grid"
      eyebrow={content.eyebrow}
      headlineLines={content.headlineLines}
      subtext={content.description}
      heroImage={content.heroImage}
      heroImageAlt={content.heroImageAlt}
      heroBadges={content.heroBadges}
      phases={content.phases}
      simulationLabImage={content.simulationLabImage}
      simulationLabImageAlt={content.simulationLabImageAlt}
      simulationLabLocation={content.simulationLabLocation}
      simulationComponent={<SimulationCard type="electric-grid" />}
    />
  );
}