export type SectionId =
  | 'home'
  | 'about'
  | 'skills'
  | 'projects'
  | 'certifications'
  | 'education'
  | 'contact'
  | 'qr';

export interface NavigationItem {
  id: SectionId;
  label: string;
  href: string;
}

export interface TechnicalSkill {
  id: string;
  name: string;
  category: string;
  description: string;
  iconName: 'terminal' | 'code' | 'network' | 'chart' | 'database';
}

export interface CoreSkill {
  id: string;
  name: string;
  description: string;
  iconName: 'lightbulb' | 'cpu' | 'message' | 'users' | 'presentation' | 'clock';
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  guidance: string;
  tags: string[];
  imageUrl: string;
  imageAlt: string;
  /** Add a live URL or repository URL here to display the "View Project" button. */
  projectUrl: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  category: string;
  issuer: string;
  completedDate?: string;
  certificateCode?: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location?: string;
  period: string;
  scoreLabel: string;
  scoreValue: string;
  highlights: string;
}

export const portfolioData = {
  personal: {
    name: 'Tharun S',
    role: 'B.Tech Information Technology Student',
    headline: 'Aspiring Software Developer | IT Student | Data Analytics Enthusiast',
    college: 'Holy Cross Engineering College',
    collegeFull: 'Holy Cross Engineering College, Vagaikulam',
    location: 'Thoothukudi, Tamil Nadu, India',
    email: 'tharun23102006@gmail.com',
    phone: '8220518608',
    phoneDisplay: '+91 82205 18608',
    graduationYear: '2028',
    cgpa: '7.91',
    liveUrl: 'https://portfolio-a3b6a.web.app',
    profileImage: '/src/assets/images/tharun_profile_photo.jpg',
    profileImageAlt: 'Portrait of Tharun S, B.Tech Information Technology student',
    summary:
      'I am a motivated B.Tech Information Technology student interested in Software Development, Data Analytics, and Cloud Computing. I enjoy learning new technologies, solving problems, and improving my technical skills. I am looking for internship opportunities where I can gain practical experience and develop my professional skills.',
    aboutExtended:
      'Currently pursuing my undergraduate degree in Information Technology at Holy Cross Engineering College, Vagaikulam, I focus on building strong foundations across programming, computer networking, and business intelligence. My goal is to contribute to engineering and analytics teams while growing through hands-on software development internships.',
  },

  /** Personal GitHub and LinkedIn profile URLs. */
  social: {
    githubUrl: 'https://github.com/tharun23102006-hub',
    githubLabel: 'GitHub',
    linkedinUrl: 'https://www.linkedin.com/in/tharun-s-20b08633a/',
    linkedinLabel: 'LinkedIn',
  },

  navigation: [
    { id: 'home', label: 'Home', href: '#home' },
    { id: 'about', label: 'About', href: '#about' },
    { id: 'skills', label: 'Skills', href: '#skills' },
    { id: 'projects', label: 'Projects', href: '#projects' },
    { id: 'certifications', label: 'Certifications', href: '#certifications' },
    { id: 'education', label: 'Education', href: '#education' },
    { id: 'contact', label: 'Contact', href: '#contact' },
    { id: 'qr', label: 'QR Code', href: '#qr' },
  ] satisfies NavigationItem[],

  areasOfInterest: [
    'Cloud Computing',
    'Software Development',
    'Web Development',
    'Design',
    'Marketing',
  ],

  technicalSkills: [
    {
      id: 'c-programming',
      name: 'C Programming',
      category: 'Systems & Core Logic',
      description:
        'Structured programming, memory fundamentals, control flow, arrays, and algorithmic problem solving.',
      iconName: 'terminal',
    },
    {
      id: 'python',
      name: 'Python',
      category: 'General Purpose & Data',
      description:
        'Clean scripting, data structures, automation fundamentals, and analytical problem solving.',
      iconName: 'code',
    },
    {
      id: 'networking',
      name: 'Computer Networking Fundamentals',
      category: 'Infrastructure & Protocols',
      description:
        'OSI & TCP/IP models, IP addressing, routing concepts, and core network communication principles.',
      iconName: 'network',
    },
    {
      id: 'power-bi',
      name: 'Microsoft Power BI',
      category: 'Business Intelligence',
      description:
        'Interactive dashboard design, data modeling, visual storytelling, and executive reporting.',
      iconName: 'chart',
    },
    {
      id: 'data-analytics',
      name: 'Data Analytics Fundamentals',
      category: 'Insights & Modeling',
      description:
        'Data preparation, trend analysis, structured interpretation, and insight-driven reporting.',
      iconName: 'database',
    },
  ] satisfies TechnicalSkill[],

  coreSkills: [
    {
      id: 'problem-solving',
      name: 'Problem Solving',
      description: 'Breaking down technical challenges methodically to reach reliable solutions.',
      iconName: 'lightbulb',
    },
    {
      id: 'logical-thinking',
      name: 'Logical Thinking',
      description: 'Applying structured reasoning across code, data flows, and debugging.',
      iconName: 'cpu',
    },
    {
      id: 'communication',
      name: 'Communication',
      description: 'Articulating technical concepts clearly across peers, mentors, and teams.',
      iconName: 'message',
    },
    {
      id: 'teamwork',
      name: 'Teamwork',
      description: 'Collaborating effectively in academic initiatives and shared project milestones.',
      iconName: 'users',
    },
    {
      id: 'presentation-skills',
      name: 'Presentation Skills',
      description: 'Structuring dashboards and project findings into clear, persuasive walkthroughs.',
      iconName: 'presentation',
    },
    {
      id: 'time-management',
      name: 'Time Management',
      description: 'Balancing coursework, project deliverables, and continuous skill development.',
      iconName: 'clock',
    },
  ] satisfies CoreSkill[],

  projects: [
    {
      id: 'power-bi-analytics',
      title: 'Power BI Application – Data Analytics Project',
      subtitle: 'College Management Initiative · Certified Completion',
      description:
        'Participated in a data analytics project conducted by college management under the guidance of Ms. Subbu Lakshmi, founder of Eskillete Techserv. Completed the project as part of a college initiative and received a certificate.',
      guidance: 'Guided by Ms. Subbu Lakshmi, Founder of Eskillete Techserv',
      tags: [
        'Microsoft Power BI',
        'Data Analytics',
        'Data Visualization',
        'College Initiative',
      ],
      imageUrl: '/src/assets/images/powerbi_analytics_project_1797317296746.jpg',
      imageAlt: 'Power BI Application Data Analytics dashboard preview on studio monitor',
      projectUrl: '',
    },
  ] satisfies ProjectItem[],

  certifications: [
    {
      id: 'ms-power-bi-beginners',
      title: 'Power BI for Beginners',
      category: 'Business Intelligence & Data Analytics',
      issuer: 'Simplilearn SkillUp (Powered by Microsoft)',
      completedDate: '19th April 2026',
      certificateCode: '10125610',
      description:
        'Foundational certification covering Power BI Desktop workflows, data connections, visualization design, and interactive report building.',
      imageUrl: '/src/assets/images/power_bi_for_beginners_certificate.png',
      imageAlt:
        'Power BI for Beginners Declaration of Completion certificate awarded to Tharun S by Simplilearn SkillUp, powered by Microsoft',
    },
  ] satisfies CertificationItem[],

  education: [
    {
      id: 'btech-it',
      degree: 'B.Tech Information Technology',
      institution: 'Holy Cross Engineering College',
      location: 'Vagaikulam, Thoothukudi',
      period: '2024 – 2028',
      scoreLabel: 'Current CGPA',
      scoreValue: '7.91',
      highlights:
        'Focusing on Software Development, Computer Networking Fundamentals, Data Analytics, and Cloud Computing.',
    },
    {
      id: 'hsc',
      degree: 'HSC (Higher Secondary Certificate)',
      institution: 'Higher Secondary Education',
      period: 'Completed',
      scoreLabel: 'Score',
      scoreValue: '64%',
      highlights: 'Built academic discipline and foundational analytical reasoning.',
    },
    {
      id: 'sslc',
      degree: 'SSLC (Secondary School Leaving Certificate)',
      institution: 'Secondary School Education',
      period: 'Completed',
      scoreLabel: 'Score',
      scoreValue: '65%',
      highlights: 'Established core mathematics, science, and communication fundamentals.',
    },
  ] satisfies EducationItem[],
};
