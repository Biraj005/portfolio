export const personalInfo = {
  name: 'Biraj Roy',
  title: 'Full-Stack Developer',
  tagline:
    'Building scalable web applications with React, Node.js, and modern backend systems.',
  email: 'birajroy0007@gmail.com',
  phone: '+91-7810941767',
  profileImage: '/images/profile.png',
  links: {
    linkedin: 'https://www.linkedin.com/in/biraj-roy-068254324',
    github: 'https://github.com/Biraj005',
    leetcode: 'https://leetcode.com/u/dy_dx_biraj/',
    codeforces: 'https://codeforces.com/profile/roybiraj179',
  },
};

export const education = {
  institution: 'Jalpaiguri Government Engineering College (Autonomous)',
  location: 'Jalpaiguri, India',
  degree: 'B.Tech in Computer Science and Engineering',
  cgpa: '8.64 upto 3rd sem',
  period: 'Oct 2024 — July 2028',
};

export const skills = [
  {
    category: 'Languages',
    items: ['C', 'C++', 'JavaScript', 'TypeScript', 'Java', 'Python', 'HTML', 'CSS'],
  },
  {
    category: 'Frameworks & Libraries',
    items: [
      'React.js',
      'React Native',
      'Next.js',
      'Node.js',
      'Express.js',
      'Redux',
      'Spring Boot',
      'NestJS',
    ],
  },
  {
    category: 'Databases & Tools',
    items: ['MongoDB', 'PostgreSQL', 'Git', 'GitHub', 'Docker', 'RabbitMQ', 'Redis', 'VS Code'],
  },
  {
    category: 'Coursework',
    items: ['Data Structures & Algorithms', 'Object-Oriented Programming'],
  },
];

export const experience = {
  role: 'Full-Stack Developer',
  highlights: [
    'Architected full-stack web solutions using MongoDB, Express.js, React.js, and Node.js with real-time capabilities.',
    'Engineered secure backend systems with Node.js and JWT authentication to protect user data and manage sessions.',
    'Implemented optimized media handling pipelines using Cloudinary for efficient image storage and retrieval.',
  ],
};

export const projects = [
  {
    name: 'CineFlux - Movie Booking Platform',
    tech: ['React.js', 'NestJS', 'TypeScript', 'PostgreSQL', 'TypeORM', 'Redis', 'Razorpay'],
    github: 'https://github.com/Biraj005/movie_booking',
    highlights: [
      'Built a scalable full-stack movie ticket booking platform using React.js, NestJS, TypeScript, PostgreSQL, and TypeORM.',
      'Implemented secure JWT authentication with role-based access control for Users, Theater Admins, and System Admins.',
      'Designed a robust booking workflow using database transactions and pessimistic locking to ensure data consistency during concurrent seat reservations.',
      'Integrated Redis-based seat locking to temporarily reserve seats and prevent double booking under high concurrency.',
      'Integrated Razorpay payment gateway for secure online payments with booking confirmation only after successful payment.',
      'Developed theater, screen, show, and seat management modules with real-time seat availability and booking status updates.',
    ],
  },
  {
    name: 'Waste Management System',
    tech: ['Spring Boot', 'React', 'React Native', 'PostgreSQL', 'JWT', 'Cloudinary'],
    github: 'https://github.com/Biraj005/wastagemanagmentapp/',
    highlights: [
      'Built a full-stack multi-platform system with a Spring Boot backend, React admin dashboard, and React Native mobile app.',
      'Implemented JWT-based authentication and role-based access control (Admin, District Admin, User).',
      'Designed a complaint management system with image uploads using Cloudinary and real-time status tracking.',
      'Integrated geolocation and camera features for location-based waste reporting in the mobile application.',
    ],
  },
  {
    name: 'Real-Time Chat Application',
    tech: ['React.js', 'Node.js', 'Socket.io', 'JWT'],
    github: 'https://github.com/Biraj005/chatApp',
    highlights: [
      'Architected a real-time messaging platform allowing users to exchange instant text and media.',
      'Utilized WebSockets for bi-directional communication and established secure authentication flows.',
      'Created a responsive UI with state management for a seamless user experience across devices.',
    ],
  },
  {
    name: 'Career Grind - Job Portal',
    tech: ['Next.js', 'TypeScript', 'PostgreSQL', 'RabbitMQ', 'Redis', 'Docker'],
    github: 'https://github.com/Biraj005',
    highlights: [
      'Designed a scalable microservices architecture separating Auth, User, Job, and Notification services.',
      'Implemented RabbitMQ for asynchronous event-driven communication.',
      'Engineered robust role-based access control (RBAC) for recruiters and job seekers using JWT authentication.',
      'Optimized PostgreSQL schemas with indexing and deployed containerized services using Docker.',
    ],
  },
];

export const achievements = [
  {
    title: 'LeetCode Knight',
    detail: 'Max Rating 2061 (Top 5%). Solved 800+ problems.',
  },
  {
    title: 'Codeforces Expert',
    detail: 'Max Rating 1604. Solved 900+ problems.',
  },
  {
    title: 'Global Rank 297',
    detail: 'Codeforces Round 1076',
  },
  {
    title: 'Global Rank 566',
    detail: 'Codeforces Round 1096',
  },
  {
    title: 'Global Rank 840',
    detail: 'LeetCode Weekly Contest 480',
  },
  {
    title: 'Global Rank 694',
    detail: 'LeetCode Biweekly Contest 168',
  },
  {
    title: '1800+ Problems',
    detail: 'Solved over 1800+ algorithmic problems across various coding platforms.',
  },
];

export const extracurricular = [
  {
    title: 'NSS Unit Volunteer',
    detail:
      'Participated in campus cleanliness initiatives and helped clean and organize a 100 sq. meter area of the college campus.',
  },
  {
    title: 'Coding Club',
    detail: 'Active member of the college Coding Club.',
  },
];

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
];
