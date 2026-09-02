import React from "react";
import DigitalTwinSectorTemplate from "../components/DigitalTwinSectorTemplate";
import { SECTOR_CONTENT } from "../constants/sectorContent";

export default function DigitalTwinBridgesStructures() {
  const content = SECTOR_CONTENT["bridges-structures"];
  return (
    <DigitalTwinSectorTemplate
      sectorId="bridges-structures"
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
