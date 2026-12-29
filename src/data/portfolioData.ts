export type SectionId =
  | 'home'
  | 'about'
  | 'skills'
  | 'projects'
  | 'certifications'
  | 'achievements'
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
  programme?: string;
  issuedBy?: string;
  duration?: string;
  completedDate?: string;
  location?: string;
  certificateCode?: string;
  description: string;
  imageUrl: string;
  certificatePdfUrl?: string;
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

export interface AchievementItem {
  id: string;
  title: string;
  organization: string;
  date: string;
  previewUrl: string;
  documentUrl: string;
  fileKind: 'pdf' | 'image';
  imageAlt: string;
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
    { id: 'achievements', label: 'Achievements', href: '#achievements' },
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
    {
      id: 'ecell-leaders-development-workshop',
      title: 'ECell Leaders Development Workshop',
      category: 'Innovation & Entrepreneurship Leadership',
      issuer: 'Entrepreneurship Development and Innovation Institute (EDII-TN)',
      programme: 'Tamil Nadu Youth Innovation & Entrepreneurship Development Programme',
      issuedBy: 'Government of Tamil Nadu',
      duration: '2 Days',
      completedDate: '22–23 December 2026',
      location: 'Thoothukudi, Tamil Nadu',
      certificateCode: 'EDIITN/2026//ECL/DEC/1376',
      description:
        'Completed a 2-day ECell Leaders Development Workshop training under the Tamil Nadu Youth Innovation & Entrepreneurship Development Programme Scheme, issued by the Government of Tamil Nadu.',
      imageUrl: '/src/assets/images/ecell_leaders_development_workshop_certificate.png',
      certificatePdfUrl: '/certificates/ecell_leaders_development_workshop_certificate.pdf',
      imageAlt:
        'ECell Leaders Development Workshop certificate issued by Entrepreneurship Development and Innovation Institute (EDII-TN), Government of Tamil Nadu to Tharun S',
    },
    {
      id: 'data-analytics-bootcamp-hackathon',
      title: 'Data Analytics Bootcamp & Elite DataSprint - X Hackathon 2.0',
      category: 'Data Analytics & Business Intelligence',
      issuer: 'Holy Cross Engineering College & Eskillite TechServ',
      duration: '30 Hours',
      completedDate: '15–22 April 2026',
      location: 'Tuticorin & Tirunelveli, Tamil Nadu',
      description:
        'Completed the 30-Hours Data Analytics Bootcamp and actively participated in Elite DataSprint - X Hackathon 2.0 covering EDA with Python, Microsoft Power BI, SQL querying, and Power BI Service with Python Streamlit.',
      imageUrl: '/src/assets/images/achievements/data_analytics_bootcamp_hackathon.png',
      certificatePdfUrl: '/achievements/data_analytics_bootcamp_hackathon.pdf',
      imageAlt:
        'Data Analytics Bootcamp & Elite DataSprint - X Hackathon 2.0 certificate awarded to Tharun S',
    },
  ] satisfies CertificationItem[],

  achievements: [
    {
      id: 'nexorithm-2k26-paper-presentation',
      title: 'NEXORITHM 2K26 — Paper Presentation (National Symposium)',
      organization: 'Infant Jesus College of Engineering (CSE & AI&DS)',
      date: '18 September 2026',
      previewUrl: '/src/assets/images/achievements/nexorithm_2k26_paper_presentation.png',
      documentUrl: '/achievements/nexorithm_2k26_paper_presentation.pdf',
      fileKind: 'pdf',
      imageAlt:
        'NEXORITHM 2K26 Paper Presentation Certificate of Appreciation awarded to Tharun S',
    },
    {
      id: 'visionary-vibes-vision-vault',
      title: 'Visionary Vibes Symposium — Vision Vault',
      organization: 'Kamaraj College & FACE Prep Campus',
      date: '20 February 2026',
      previewUrl: '/src/assets/images/achievements/visionary_vibes_vision_vault.png',
      documentUrl: '/achievements/visionary_vibes_vision_vault.pdf',
      fileKind: 'pdf',
      imageAlt:
        'Visionary Vibes Symposium Vision Vault Certificate of Participation awarded to Tharun S',
    },
    {
      id: 'sports-day-1500m-first-prize',
      title: 'Sports Day Celebrations — 1500 mts (I Prize)',
      organization: 'Holy Cross Engineering College',
      date: '17 March 2026',
      previewUrl: '/src/assets/images/achievements/sports_day_1500m_first_prize.png',
      documentUrl: '/achievements/sports_day_1500m_first_prize.pdf',
      fileKind: 'pdf',
      imageAlt:
        'Holy Cross Engineering College Sports Day 1500 mts First Prize Certificate of Achievement awarded to Tharun S',
    },
    {
      id: 'sports-day-cricket-runner',
      title: 'Sports Day Celebrations — Cricket (Runner-Up)',
      organization: 'Holy Cross Engineering College',
      date: '17 March 2026',
      previewUrl: '/src/assets/images/achievements/sports_day_cricket_runner.png',
      documentUrl: '/achievements/sports_day_cricket_runner.pdf',
      fileKind: 'pdf',
      imageAlt:
        'Holy Cross Engineering College Sports Day Cricket Runner-Up Certificate of Achievement awarded to Tharun S',
    },
    {
      id: 'sports-day-4x400m-relay-third-prize',
      title: 'Sports Day Celebrations — 4 × 400 mts Relay (III Prize)',
      organization: 'Holy Cross Engineering College',
      date: '17 March 2026',
      previewUrl: '/src/assets/images/achievements/sports_day_4x400m_relay_third_prize.png',
      documentUrl: '/achievements/sports_day_4x400m_relay_third_prize.pdf',
      fileKind: 'pdf',
      imageAlt:
        'Holy Cross Engineering College Sports Day 4x400m Relay Third Prize Certificate of Achievement awarded to Tharun S',
    },
    {
      id: 'thoothukudi-police-mini-marathon-2021',
      title: 'Police Commemoration Day 2021 — Mini Marathon',
      organization: 'Thoothukudi District Police (Tamil Nadu Police)',
      date: '24 October 2021',
      previewUrl: '/src/assets/images/thoothukudi_police_mini_marathon_2021.png',
      documentUrl: '/certificates/thoothukudi_police_mini_marathon_2021.pdf',
      fileKind: 'pdf',
      imageAlt:
        'Thoothukudi District Police Commemoration Day 2021 Mini Marathon Participation Certificate awarded to S. Tharun',
    },
    {
      id: 'jci-namma-thoothukudi-marathon-2023',
      title: 'Elite Namma Thoothukudi Marathon — 10 KM (Men)',
      organization: 'Junior Chamber International (JCI) Tuticorin Herculaneum Elite',
      date: '30 April 2023',
      previewUrl: '/src/assets/images/jci_namma_thoothukudi_marathon_2023.png',
      documentUrl: '/certificates/jci_namma_thoothukudi_marathon_2023.pdf',
      fileKind: 'pdf',
      imageAlt:
        'JCI Tuticorin Herculaneum Elite Namma Thoothukudi Marathon 10 KM Certificate of Participation awarded to Tharun S',
    },
    {
      id: 'republic-day-4x400m-relay-first-2024',
      title: 'Bharathiyar & Republic Day Zone Level Games — 4 × 400 mts Relay (First Place)',
      organization: 'School Education Department (Thoothukudi Urban Zone)',
      date: '2023–2024',
      previewUrl: '/src/assets/images/republic_day_4x400m_relay_first_2024.png',
      documentUrl: '/certificates/republic_day_4x400m_relay_first_2024.pdf',
      fileKind: 'pdf',
      imageAlt:
        'School Education Department Zone Level Games & Sports 4x400m Relay First Place Certificate of Merit awarded to S. Tharun',
    },
    {
      id: 'voc-college-mini-marathon-2021',
      title: '150th Birth Anniversary Mini Marathon — V.O. Chidambaram',
      organization: 'V.O. Chidambaram College, Thoothukudi',
      date: '9 October 2021',
      previewUrl: '/src/assets/images/voc_college_mini_marathon_2021.png',
      documentUrl: '/certificates/voc_college_mini_marathon_2021.pdf',
      fileKind: 'pdf',
      imageAlt:
        'V.O. Chidambaram College 150th Birth Anniversary Mini Marathon Certificate of Participation awarded to S. Tharun',
    },
    {
      id: 'easy-fitness-mini-marathon-2023',
      title: 'Run for the Stress Free Life — Thoothukudi District Level Mini Marathon',
      organization: 'Easy Fitness Sports Academy & Yoshikazu Matsushima Karate Association',
      date: '22 January 2023',
      previewUrl: '/src/assets/images/easy_fitness_mini_marathon_2023.png',
      documentUrl: '/certificates/easy_fitness_mini_marathon_2023.pdf',
      fileKind: 'pdf',
      imageAlt:
        'Easy Fitness Sports Academy Thoothukudi District Level Mini Marathon certificate awarded to S. Tharun',
    },
  ] satisfies AchievementItem[],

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
