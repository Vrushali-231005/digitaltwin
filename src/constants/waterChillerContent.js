// Demo content for the Water Chiller Plant page.
// Images reuse the Water Utilities card image until real ones are added.
const DEMO_IMAGE = '/images/home/Waterutilities_home.webp';

export const WATER_CHILLER_CONTENT = {
    eyebrow: 'Water Chiller Plant Digital Twin',
    headlineLines: ['Smarter Cooling.', 'Lower Energy Use.'],
    description:
        'Monitor chillers, pumps and cooling towers in one live 3D view of your plant.',
    heroImage: DEMO_IMAGE,
    heroImageAlt: 'Water chiller plant digital twin',
    heroBadges: [
        { label: 'Chilled Water Supply', value: '7.0 °C', position: 'top-left' },
        { label: 'Plant Efficiency', value: '0.62 kW/TR', position: 'bottom-right' },
    ],
    phases: [
        {
            number: '01',
            label: 'Phase 01 — Monitor',
            title: 'Live Plant Visibility',
            body: 'Track temperatures, flow rates and equipment status across the plant in real time.',
            ctaLabel: 'View Monitoring',
            image: DEMO_IMAGE,
            imageAlt: 'Live chiller plant monitoring',
        },
        {
            number: '02',
            label: 'Phase 02 — Predict',
            title: 'Predictive Maintenance',
            body: 'Spot fouling, pump wear and efficiency drift before they cause downtime.',
            ctaLabel: 'Explore Predictions',
            image: DEMO_IMAGE,
            imageAlt: 'Chiller maintenance prediction',
        },
        {
            number: '03',
            label: 'Phase 03 — Optimize',
            title: 'Energy Optimization',
            body: 'Test setpoints and chiller sequencing in the twin before applying them on site.',
            ctaLabel: 'See Optimization',
            image: DEMO_IMAGE,
            imageAlt: 'Chiller energy optimization',
        },
    ],
    simulationLabImage: DEMO_IMAGE,
    simulationLabImageAlt: 'Water chiller plant 3D simulation',
    simulationLabLocation: 'Central Plant Room',
};