export const projects = [
  {
    title: 'Enterprise Event-Driven Microservices Backend System',
    tech: ['Java 8', 'Spring Boot', 'Kafka', 'AWS EventBridge', 'Lambda', 'PostgreSQL', 'Docker', 'Maven'],
    description: [
      'Built an event-driven architecture for real-time enterprise workflows.',
      'Reduced service coupling through asynchronous Kafka and EventBridge communication.',
      'Secured REST APIs with OAuth2/JWT and documented contracts through Swagger.',
    ],
  },
  {
    title: 'AWS Serverless Data Synchronization & Credential Management',
    tech: ['AWS Lambda', 'PostgreSQL', 'Secrets Manager', 'Spring Boot', 'Maven'],
    description: [
      'Created serverless automation for database synchronization and JFrog credential rotation.',
      'Reduced manual operations effort by 40% with zero-downtime credential management.',
      'Improved reliability around scheduled backend maintenance workflows.',
    ],
  },
  {
    title: 'Automated Excel Report Generation Pipeline',
    tech: ['Java 8', 'Spring Boot', 'AWS S3', 'Lambda', 'PostgreSQL', 'EventBridge'],
    description: [
      'Generated dynamic Excel reports from enterprise datasets.',
      'Tracked report progress through PostgreSQL and REST status APIs.',
      'Connected API triggers, serverless processing, and durable S3 delivery.',
    ],
  },
];
