import React from "react";
import DigitalTwinSectorTemplate from "../components/DigitalTwinSectorTemplate";
import { SECTOR_CONTENT } from "../constants/sectorContent";

export default function DigitalTwinGIS() {
  const content = SECTOR_CONTENT["gis-geospatial"];
  return (
    <DigitalTwinSectorTemplate
      sectorId="gis-geospatial"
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
