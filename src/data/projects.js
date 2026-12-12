import tradeTermHubPreview from "../assets/trade-term-hub-preview.gif";
import sentinelNavPreview from "../assets/sentinelnav-preview.png";
import dellClinicPreview from "../assets/dell-clinic-preview.gif";

export const PROJECTS = [
  {
    id: 1,
    title: 'Dell Clinic',
    description:
      'A telemedicine platform that helps patients track their place in the queue and get updates before a consultation. Microservices on AWS handle AI triage and real-time notifications.',
    tags: [
      'React',
      'Flask',
      'Docker',
      'AWS',
      'RabbitMQ',
      'Firebase',
      'WebSocket',
      'GitHub Actions'
    ],
    media: {
      type: "image",
      src: dellClinicPreview,
      alt: "Dell Clinic telemedicine platform preview",
    },
    demoLink: '',
    codeLink: ''
  },
  {
    id: 2,
    title: 'Trade Term Hub',
    description:
      'Ask a question about tariffs in plain language and get alerts when rates change. The platform combines semantic search with event-driven notifications.',
    tags: [
      'Spring Boot',
      'Flask',
      'Vue',
      'Redis',
      'PostgreSQL',
      'Pinecone',
      'AWS',
      'WebSocket'
    ],
    media: {
      type: "image",
      src: tradeTermHubPreview,
      alt: "Trade Term Hub tariff calculator preview",
    },
    demoLink: '',
    codeLink: 'https://github.com/Kyzuma/CSD_Tariffic'
  },
  {
    id: 3,
    title: 'SentinelNav',
    description:
      'A walking and transit app for getting home at night. It uses OpenStreetMap data to suggest routes, gives spoken directions and lets you send an SOS to local emergency contacts.',
    tags: [
      'Spring Boot',
      'React',
      'GraphHopper',
      'OpenStreetMap',
      'Docker'
    ],
    media: {
      type: "image",
      src: sentinelNavPreview,
      alt: "SentinelNav safe walking route map preview",
    },
    demoLink: '',
    codeLink: ''
  }
];
