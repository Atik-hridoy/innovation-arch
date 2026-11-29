export type ServiceSlug =
  | 'web-development'
  | 'mobile-app-development'
  | 'ai-automation'
  | 'cloud-infrastructure';

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceDefinition {
  slug: ServiceSlug;
  title: string;
  shortTitle: string;
  clientNeed: string;
  oneLiner: string;
  exploreLabel: string;
  metaTitle: string;
  metaDescription: string;
  heroIntro: string;
  whatWeBuild: string[];
  possibleScope: string[];
  firstReleaseExample: {
    heading: string;
    body: string;
  };
  deliverables: string[];
  processSteps: string[];
  faqs: ServiceFaq[];
  ctaLabel: string;
  contactOption: string;
  image: string;
  hasAutomationDemo?: boolean;
}

export const SERVICES_CATALOG: ServiceDefinition[] = [
  {
    slug: 'web-development',
    title: 'Web Development',
    shortTitle: 'Web platform',
    clientNeed: '“We need a browser-based system for customers or staff.”',
    oneLiner:
      'Web platforms for customers and business operations—built around your daily workflows.',
    exploreLabel: 'Explore web development',
    metaTitle: 'Web Development Services | Innovation Ark',
    metaDescription:
      'Custom web platforms, customer portals, and business dashboards. Explore our development process and discuss your requirements.',
    heroIntro: 'Web platforms for customers and business operations.',
    whatWeBuild: [
      'Customer portals',
      'Internal dashboards',
      'Booking systems',
      'E-commerce & order portals',
    ],
    possibleScope: [
      'User accounts & login',
      'Role-based access permissions',
      'Search & filtering',
      'Reporting & exports',
      'Third-party integrations',
    ],
    firstReleaseExample: {
      heading: 'Example first release scope',
      body: 'A possible first release: product records, stock updates, order entry, and basic reporting. Additional workflows and integrations are scoped around your requirements.',
    },
    deliverables: [
      'Agreed interface designs',
      'Developed web application',
      'Testing & quality review',
      'Deployment & team handover',
    ],
    processSteps: [
      'Requirements',
      'Scope',
      'Design',
      'Development',
      'Review',
      'Release',
    ],
    faqs: [
      {
        question: 'Do we need our own hosting before starting?',
        answer:
          'No. We can recommend a suitable hosting setup or deploy to your existing cloud account during the release phase.',
      },
      {
        question: 'Can it connect with our existing spreadsheets or systems?',
        answer:
          'Yes. During scoping we review your existing tools, CSV/Excel workflows, or APIs and plan what should be imported or connected.',
      },
      {
        question: 'Who provides the content and product data?',
        answer:
          'You provide your business copy, pricing, and product records; we structure the interface so your team can update them easily after handover.',
      },
    ],
    ctaLabel: 'Discuss your web project',
    contactOption: 'Web platform',
    image: '/images/web.webp',
  },
  {
    slug: 'mobile-app-development',
    title: 'Mobile App Development',
    shortTitle: 'Mobile app',
    clientNeed: '“We want customers to use our service directly from their phones.”',
    oneLiner:
      'Cross-platform Android and iOS apps connected cleanly to your admin dashboard.',
    exploreLabel: 'Explore mobile development',
    metaTitle: 'Mobile App Development Services | Innovation Ark',
    metaDescription:
      'Android and iOS mobile apps for customers, students, and field teams with admin content management. Discuss your mobile app requirements.',
    heroIntro:
      'Mobile apps that put your service in your customers’ hands on Android and iOS.',
    whatWeBuild: [
      'Customer & student companion apps',
      'Booking & service tracking apps',
      'Field-staff & delivery apps',
      'Admin portals to manage app content',
    ],
    possibleScope: [
      'Android & iOS app builds',
      'Push notifications & reminders',
      'Offline-friendly data caching',
      'Admin dashboard for content updates',
      'Secure user authentication',
    ],
    firstReleaseExample: {
      heading: 'Example first release scope (e.g. Training Centre App)',
      body: 'A possible first release: student login, class schedule, lesson materials uploaded by admins, and announcements. Live quizzes or payment gateways can be scoped in a later phase.',
    },
    deliverables: [
      'Clickable screen flows & UI design',
      'Android / iOS application build',
      'Connected admin backend & APIs',
      'Store submission support & handover',
    ],
    processSteps: [
      'Requirements',
      'Scope',
      'Design',
      'Development',
      'Review',
      'Release',
    ],
    faqs: [
      {
        question: 'What will students or customers actually do in the app?',
        answer:
          'We map the core daily actions first—such as viewing schedules, accessing materials, placing orders, or receiving updates—so the app stays fast and clear.',
      },
      {
        question: 'How does our admin team update content in the app?',
        answer:
          'Every mobile app is paired with a web admin panel where your staff can publish updates, upload files, or manage users without touching code.',
      },
      {
        question: 'Do we have to launch on both Android and iOS at once?',
        answer:
          'Not necessarily. We build with cross-platform Flutter so both are supported, and you can choose to launch Android first or both together based on your audience.',
      },
    ],
    ctaLabel: 'Discuss your mobile app',
    contactOption: 'Mobile app',
    image: '/images/mobile_dashboard.jpg',
  },
  {
    slug: 'ai-automation',
    title: 'AI & Automation',
    shortTitle: 'Automation',
    clientNeed: '“We keep copying, checking, or processing the same information manually.”',
    oneLiner:
      'Practical workflow automation that extracts, checks, and routes data with human review.',
    exploreLabel: 'Explore AI & automation',
    metaTitle: 'AI & Workflow Automation Services | Innovation Ark',
    metaDescription:
      'Practical business automation, document extraction, and human-in-the-loop workflows for operations and accounts teams.',
    heroIntro:
      'Practical automation for repetitive document entry, checks, and internal handoffs.',
    whatWeBuild: [
      'Invoice & document data extraction',
      'Automated enquiry routing & summaries',
      'Spreadsheet & ERP sync pipelines',
      'Human-in-the-loop review queues',
    ],
    possibleScope: [
      'Structured field extraction',
      'Validation & duplicate checks',
      'Editable review screen before export',
      'CSV / Excel / API export',
      'Activity logs for auditability',
    ],
    firstReleaseExample: {
      heading: 'Example first release scope (e.g. Accounts Invoice Workflow)',
      body: 'A possible first release: upload or forward sample invoices, extract supplier, invoice number, and total into an editable review table, and export approved rows to CSV/Excel.',
    },
    deliverables: [
      'Workflow mapping & input/output spec',
      'Extraction & validation pipeline',
      'Human review interface',
      'Deployment & team walkthrough',
    ],
    processSteps: [
      'Requirements',
      'Scope',
      'Prototype',
      'Development',
      'Review',
      'Release',
    ],
    faqs: [
      {
        question: 'What inputs can the automation read?',
        answer:
          'PDFs, scanned invoices, form submissions, emails, or structured spreadsheets—scoped around the exact formats your team receives.',
      },
      {
        question: 'What if the extracted data has a mistake?',
        answer:
          'We design a human review step before anything is exported or saved to your accounting sheet, so your team stays in control.',
      },
      {
        question: 'Do we need a large AI budget to start?',
        answer:
          'No. We start with one repetitive bottleneck, validate accuracy on your real sample documents, and only expand what proves useful.',
      },
    ],
    ctaLabel: 'Discuss your automation workflow',
    contactOption: 'Automation',
    image: '/images/Data Science.jpg',
    hasAutomationDemo: true,
  },
  {
    slug: 'cloud-infrastructure',
    title: 'Cloud Infrastructure',
    shortTitle: 'Cloud support',
    clientNeed: '“We already have software; we need deployment, hosting, and monitoring organized.”',
    oneLiner:
      'Reliable server setup, automated backups, SSL, and ongoing monitoring for live applications.',
    exploreLabel: 'Explore cloud infrastructure',
    metaTitle: 'Cloud Infrastructure & Deployment Services | Innovation Ark',
    metaDescription:
      'VPS setup, production deployment, automated backups, monitoring, and ongoing support for existing web and backend applications.',
    heroIntro:
      'Organized deployment, hosting, backups, and monitoring for your live software.',
    whatWeBuild: [
      'VPS & cloud server provisioning',
      'Zero-downtime deployment pipelines',
      'SSL, domain & reverse-proxy setup',
      'Automated database & media backups',
    ],
    possibleScope: [
      'Server hardening & firewall rules',
      'Automated backup schedules',
      'Uptime & error monitoring alerts',
      'Database migration & tuning',
      'Ongoing maintenance retainer',
    ],
    firstReleaseExample: {
      heading: 'Example first release scope',
      body: 'A possible first release: audit your existing server, configure clean Nginx/SSL routing, set up automated daily database backups, and add uptime alerts.',
    },
    deliverables: [
      'Configured production environment',
      'Automated backup & restore verification',
      'Monitoring & alert setup',
      'Runbook & access handover',
    ],
    processSteps: [
      'Audit',
      'Scope',
      'Provision',
      'Migrate',
      'Verify',
      'Handover',
    ],
    faqs: [
      {
        question: 'Which parts of hosting and support are included?',
        answer:
          'We clearly separate one-time setup (server, SSL, deployment, backups) from optional ongoing monthly monitoring and maintenance.',
      },
      {
        question: 'Can you work with our existing VPS or AWS account?',
        answer:
          'Yes. We deploy directly onto your OVH, DigitalOcean, Hostinger, or AWS account so you retain full ownership.',
      },
      {
        question: 'Will our live site go down during migration?',
        answer:
          'We stage and verify the new environment first, then switch DNS/routing during a planned low-traffic window.',
      },
    ],
    ctaLabel: 'Discuss your infrastructure',
    contactOption: 'Cloud support',
    image: '/images/cube-world.png',
  },
];

export function getServiceBySlug(slug: string): ServiceDefinition | undefined {
  return SERVICES_CATALOG.find((s) => s.slug === slug);
}
