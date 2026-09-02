import React from "react";
import DigitalTwinSectorTemplate from "../components/DigitalTwinSectorTemplate";
import { SECTOR_CONTENT } from "../constants/sectorContent";

export default function DigitalTwinWaterUtilities() {
  const content = SECTOR_CONTENT["water-utilities"];
  return (
    <DigitalTwinSectorTemplate
      sectorId="water-utilities"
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
    />
  );
}
