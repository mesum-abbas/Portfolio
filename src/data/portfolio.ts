export interface PersonalInfo {
  name: string;
  title: string;
  bio: string;
  location: string;
  currentStatus: string;
}

export interface ContactInfo {
  emails: string[];
  phone: string;
  linkedin: string;
  github: string;
  leetcode: string;
}

export interface Skill {
  name: string;
  category: 'frontend' | 'backend' | 'databases' | 'tools' | 'styling';
  proficiency: number; // 0-100
  icon?: string;
}

export interface Project {
  name: string;
  description: string;
  technologies: string[];
  githubUrl: string;
  liveUrl?: string;
  keyFeatures: {
    [key: string]: string[];
  };
  image?: string;
}

export interface Experience {
  company: string;
  role: string;
  duration: string;
  description: string;
  achievements: string[];
  technologies: string[];
}

export interface Education {
  degree: string;
  institution: string;
  year: string;
  currentYear: string;
}

export interface Certification {
  platform: string;
  certificateUrl: string;
  title?: string;
}

export interface PortfolioData {
  personalInfo: PersonalInfo;
  contactInfo: ContactInfo;
  skills: Skill[];
  projects: Project[];
  experience: Experience[];
  education: Education;
  certifications: Certification[];
  learningInterests: string[];
}

export const portfolioData: PortfolioData = {
  personalInfo: {
    name: "Muhammad Mesum Abbas",
    title: "Aspiring CS Student | Future Full-Stack Innovator | Data Analyst",
    bio: "I'm a 2nd year Computer Science student with a passion for problem-solving, coding, and exploring how technology can solve real-world challenges. I'm an eager-to-learn data analyst, currently building my skills in data structures, algorithms, and web development, while actively exploring upcoming technologies like AI and cloud computing. I believe in continuous learning and enjoy turning ideas into meaningful projects.",
    location: "Karachi",
    currentStatus: "Undergraduate student learner"
  },
  
  contactInfo: {
    emails: [
      "messum321@gmail.com",
      "mesumabbas.s3483@gmail.com"
    ],
    phone: "03344508100",
    linkedin: "https://www.linkedin.com/in/mesum-abbas-b2a2a9305/",
    github: "https://github.com/mesum-abbas",
    leetcode: "https://leetcode.com/u/_Mesum_abbas238/"
  },
  
  skills: [
    // Frontend
    { name: "HTML5", category: "frontend", proficiency: 85 },
    { name: "CSS3", category: "frontend", proficiency: 80 },
    { name: "React", category: "frontend", proficiency: 75 },
    
    // Styling
    { name: "Tailwind CSS", category: "styling", proficiency: 80 },
    
    // Backend
    { name: "Python", category: "backend", proficiency: 85 },
    
    // Databases
    { name: "PostgreSQL", category: "databases", proficiency: 70 },
    { name: "MySQL", category: "databases", proficiency: 65 },
    
    // Tools
    { name: "Git", category: "tools", proficiency: 80 },
    { name: "AWS", category: "tools", proficiency: 60 },
    { name: "Figma", category: "tools", proficiency: 70 },
    { name: "Canva", category: "tools", proficiency: 85 },
    { name: "PowerBI", category: "tools", proficiency: 75 }
  ],
  
  projects: [
    {
      name: "MBTI Personality Test",
      description: "A comprehensive personality assessment tool based on the Myers-Briggs Type Indicator (MBTI) framework. This interactive application helps users discover their personality type through carefully crafted questions that assess preferences in four key dimensions: Extraversion/Introversion, Sensing/Intuition, Thinking/Feeling, and Judging/Perceiving. Features a beautiful, colorful interface with smooth animations and detailed personality insights.",
      technologies: ["C Language", "Raylib", "Graphics Programming"],
      githubUrl: "https://github.com/mesum-abbas/MBTI-Quiz-Game-",
      liveUrl: "https://github.com/mesum-abbas/MBTI-Quiz-Game-",
      keyFeatures: {
        "Personality Assessment": [
          "16 MBTI Personality Types - Complete type identification",
          "Four-Dimension Analysis - E/I, S/N, T/F, J/P preferences",
          "Weighted Scoring System - Accurate personality mapping",
          "Detailed Type Descriptions - Comprehensive personality insights"
        ],
        "Interactive Experience": [
          "Colorful Visual Design - Vibrant, engaging interface",
          "Smooth Animations - Fluid transitions and effects",
          "Progress Tracking - Real-time assessment progress",
          "Instant Results - Immediate personality type display"
        ],
        "User Interface": [
          "Responsive Layout - Adapts to different screen sizes",
          "Intuitive Navigation - Easy-to-use question flow",
          "Visual Feedback - Clear progress indicators",
          "Professional Design - Polished, modern appearance"
        ]
      }
    },
    {
      name: "Canteen Management System",
      description: "The Canteen Management System is a digital solution designed to streamline and automate daily operations of a canteen, including order placement, item management, billing, and reporting. This system ensures efficient food service, reduces manual errors, and improves the overall user experience for both customers and staff.",
      technologies: ["C++", "Qt Creator"],
      githubUrl: "https://github.com/mesum-abbas/Canteen_Managment_System",
      keyFeatures: {
        "Customer Module": [
          "Browse Menu - View all available food and drink items",
          "Place Orders - Quick item selection and quantity entry",
          "Live Order Status - Track order progress in real-time",
          "Instant Billing - Auto-generated receipt after order placement"
        ],
        "Admin Staff Module": [
          "Add/Edit/Delete Menu Items - Complete menu management",
          "Order Management - View and update order statuses",
          "Stock Management - Monitor inventory (optional feature)"
        ]
      }
    }
  ],
  
  experience: [
    {
      company: "Student Developer",
      role: "Self-Learning & Project Development",
      duration: "2022 - Present",
      description: "Actively learning and building projects to develop practical skills in software development and data analysis.",
      achievements: [
        "Developed interactive quiz game using C and Raylib",
        "Built comprehensive canteen management system with Qt Creator",
        "Completed multiple online courses in data analysis and programming",
        "Maintaining active presence on GitHub with regular project updates"
      ],
      technologies: ["C", "C++", "Python", "React", "HTML/CSS", "Git"]
    }
  ],
  
  education: {
    degree: "Bachelor's in Computer Science and Information Technology",
    institution: "NED University Engineering and Technology",
    year: "2024",
    currentYear: "2nd year"
  },
  
  certifications: [
    {
      platform: "DataCamp",
      certificateUrl: "https://www.datacamp.com/statement-of-accomplishment/course/d031e303b4b562389e1dc64dd2ee11134648eb94?raw=1",
      title: "Data Analysis Course"
    },
    {
      platform: "DataCamp",
      certificateUrl: "https://www.datacamp.com/statement-of-accomplishment/course/0f143ece9f75a4310bf7fae8e8e66494d83b7f7c?raw=1",
      title: "Programming Course"
    },
    {
      platform: "Coursera",
      certificateUrl: "https://www.coursera.org/account/accomplishments/certificate/TW04Z6WDG70B",
      title: "Online Course Certificate"
    },
    {
      platform: "HP Life",
      certificateUrl: "https://www.linkedin.com/in/mesum-abbas-b2a2a9305/recent-activity/all/",
      title: "HP Life Certification"
    }
  ],
  
  learningInterests: [
    "Docker",
    "DevOps", 
    "Data Structures and Algorithms (DSA)",
    "Problem Solving Strategies",
    "Artificial Intelligence (AI)",
    "Data Analysis"
  ]
};
