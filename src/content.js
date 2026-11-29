export const profile = {
    name: 'Nguyễn Thịnh',
    givenName: 'Thịnh',
    headline: 'Full Stack Engineer',
    summary: 'I build enterprise data platforms, from dashboards and search to the services that power them.',
    about: [
        'I’m a full stack engineer with four years of experience building enterprise applications. At ATN AI, I develop a platform for managing, searching, and visualizing large datasets.',
        'Previously, at TMA Solutions, I helped build GPS safety tracking, voice interaction, and cybersecurity products. My work spans microservices, APIs, event streaming, and database performance.',
    ],
};

export const experience = [
    {
        title: 'VNUHCM - University of Science',
        description: 'Earned a bachelor’s degree in Information Technology and graduated with honors.',
        boldText: 'graduated with honors',
        tags: ['C++', 'JavaScript', 'Python', 'SQL', 'React', 'Express.js'],
        date: { start: 'Sep 2019', end: 'Sep 2023' },
    },
    {
        title: 'Software Engineer at TMA Solutions',
        description: 'Built backend services for GPS safety tracking, voice interaction, and cybersecurity products. Designed microservices and REST and gRPC APIs, integrated Kafka and MQTT, and improved database performance and data synchronization across services.',
        tags: ['JavaScript', 'TypeScript', 'Python', 'C++', 'REST', 'gRPC', 'Kafka', 'MQTT', 'Debezium', 'Firebase', 'Docker', 'AWS'],
        date: { start: 'Jul 2022', end: 'Sep 2025' },
    },
    {
        title: 'Full Stack Engineer at ATN AI',
        description: 'Develop an enterprise platform for managing and visualizing large datasets. Build features such as configurable dashboards, advanced search, rule-based data grouping, and role-based access controls. Contribute to microservice design and system performance.',
        tags: ['Angular', 'Micro Frontend', 'NestJS', 'MySQL', 'Redis', 'Kafka', 'Kong API Gateway', 'Kubernetes'],
        date: { start: 'Oct 2025', end: 'Present' },
    },
];

export const projects = [
    {
        period: 'Current work',
        title: 'Enterprise Data Management & Visualization',
        role: 'Full Stack Engineer · ATN AI',
        description: 'An enterprise platform for organizing large datasets, finding records with advanced search, and exploring data through configurable dashboards. Rule-based grouping and role-based access controls help teams manage how data is organized and accessed.',
        tags: ['Angular', 'NestJS', 'Microservices', 'MySQL', 'Redis', 'Kafka'],
    },
    {
        period: 'Jul 2022 – Apr 2023',
        title: 'Remote Browser Isolation',
        imgUrl: '/media/remote-browser-isolation.webp',
        imageAlt: 'A diagram showing how a cloud browser isolates the public internet from the user endpoint',
        role: 'Frontend Engineer, Security Engineer',
        description: 'Protects organizations from web and email-based malware by routing traffic through an isolated cloud browser as part of a Zero Trust approach.',
        tags: ['C++', 'JavaScript', 'HTML5', 'CSS3', 'Chromium', 'WebSockets', 'Canvas Web API'],
    },
    {
        period: 'Started Apr 2023',
        title: 'Safety Industry',
        imgUrl: '/media/microservices.webp',
        imageAlt: 'Illustration of interconnected microservices',
        role: 'Backend Engineer',
        description: 'Helped design and build microservices for real-time emergency alerts when a user was in danger while visiting a location.',
        tags: ['TypeScript', 'Python', 'Kafka', 'MQTT', 'MySQL', 'REST API', 'gRPC', 'Express.js', 'Docker'],
    },
];

export const products = [
    {
        id: 1,
        title: 'Dolphin Learning English',
        description: 'An app for learning English.',
        linkPage: "https://dolphin-learning.vercel.app",
        imgUrl: '/media/dolphin-learning.webp',
        imageHeight: 700,
    },
    {
        id: 2,
        title: 'NFT Bookstore',
        description: 'A digital bookstore for NFT books.',
        linkPage: "http://nft-bookstore-k19.vercel.app",
        imgUrl: '/media/nft-bookstore.webp',
        imageHeight: 705,
    }
];

export const blogs = [
    {
        title: "What is the difference between Rest API and gRPC?",
        description: "Explains key differences between REST and gRPC in protocol, data format, and speed.",
        imageUrl: "/grpc_vs_rest.webp",
        createdTime: 1750762757,
        link: "https://glossy-vinyl-b40.notion.site/What-is-the-difference-between-Rest-API-and-gRPC-1ccc7acb3c8e80618b04f99e2cf08f8f"
    },
    {
        title: "Efficient Full-Text Search in Databases",
        description: "Full-text search enhances database querying by allowing users to search for words and phrases within text fields efficiently. This approach is widely used in applications requiring fast and accurate search capabilities, such as search engines, document management systems, and e-commerce platforms. Learn about indexing techniques, ranking algorithms, and how to implement full-text search in different databases.",
        imageUrl: "/media/full-text-search.webp",
        createdTime: 1742860800,
        link: "https://glossy-vinyl-b40.notion.site/Full-text-search-1c2c7acb3c8e805ebcd9f7b1cee0acb1?pvs=74"
    },
    {
        title: "What is the Event loop in javascript? How does it work? (Part 1)",
        description: "Today, I will talk about the event loop in the JavaScript programming language. The event loop is a powerful mechanism and a key factor that contributes to JavaScript’s popularity in both back-end and front-end development. Let's get started!",
        imageUrl: "/media/event-loop.webp",
        createdTime: 1739577600,
        link: "https://medium.com/@thinhnguyen020301/what-is-the-event-loop-in-javascript-how-does-it-work-part-1-7d3e53795e00"
    },
    {
        title: "Understanding Kafka: The Essential Guide for Modern Microservices",
        description: "It seems that many of you have heard about Kafka. Today, this article aims to help those who are curious about what Kafka is, as well as developers looking to learn more about this technology and how to apply it to their systems, particularly in microservice architectures. Let's get started!",
        imageUrl: "/media/kafka.webp",
        createdTime: 1728086400,
        link: "https://medium.com/@thinhnguyen020301/understanding-kafka-the-essential-guide-for-modern-microservices-508522703dac"
    },
];

export const contact = {
    email: 'thinhnguyen020301@gmail.com',
    phone: '0328043022',
    linkedIn: 'https://www.linkedin.com/in/thinhnguyen-se/',
    github: 'https://github.com/Inthh',
    imageUrl: '/media/thinh-nguyen.webp',
};

export const expertise = [
    {
        title: 'Languages & frameworks',
        description: 'I build frontend applications with Angular, React, and Next.js, and backend services with TypeScript, NestJS, and Node.js.',
        tags: ['TypeScript', 'JavaScript', 'Angular', 'React', 'Next.js', 'NestJS', 'Node.js', 'Express.js', 'Python', 'Go', 'C++'],
    },
    {
        title: 'APIs & architecture',
        description: 'I design service boundaries, build APIs, and apply role-based access controls to enterprise applications.',
        tags: ['Microservices', 'Micro Frontend', 'REST', 'gRPC', 'GraphQL', 'RBAC', 'WebSockets'],
    },
    {
        title: 'Data & messaging',
        description: 'I work on search, data visualization, database performance, and real-time data flows between services.',
        tags: ['MySQL', 'Redis', 'Kafka', 'MQTT', 'Debezium', 'Firebase'],
    },
    {
        title: 'Cloud & infrastructure',
        description: 'I work with containerized services, Kubernetes, API gateways, and AWS.',
        tags: ['Docker', 'Kubernetes', 'Kong API Gateway', 'AWS'],
    },
];

export const services = [
    {
        title: 'Full stack & API development',
        description: 'Build web applications and the REST or gRPC services that connect them to enterprise data.',
    },
    {
        title: 'Event-driven architecture',
        description: 'Design microservices and event flows for real-time features, messaging, and data synchronization.',
    },
    {
        title: 'Data platforms & dashboards',
        description: 'Build search, dashboards, and access controls that help teams find and use large datasets.',
    },
];
