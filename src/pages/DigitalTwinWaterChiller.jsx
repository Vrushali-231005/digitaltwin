import React from "react";
import DigitalTwinSectorTemplate from "../components/DigitalTwinSectorTemplate";
import SimulationCard from "../components/SimulationCard";
import { WATER_CHILLER_CONTENT } from "../constants/waterChillerContent";

export default function DigitalTwinWaterChiller() {
    const content = WATER_CHILLER_CONTENT;
    return (
        <DigitalTwinSectorTemplate
            sectorId="water-chiller"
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
            simulationComponent={<SimulationCard type="water-chiller" />}
        />
    );
}