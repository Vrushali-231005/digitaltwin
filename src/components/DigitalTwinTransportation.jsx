import React from "react";
import DigitalTwinSectorTemplate from "./DigitalTwinSectorTemplate";
import { SECTOR_CONTENT } from "../constants/sectorContent";

export default function DigitalTwinTransportation() {
  const content = SECTOR_CONTENT["transportation"];
  return (
    <DigitalTwinSectorTemplate
      sectorId="transportation"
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
