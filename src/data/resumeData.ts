export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  highlights: string[];
  technologies: string[];
}

export interface ProjectItem {
  title: string;
  period: string;
  description: string[];
  technologies: string[];
  github?: string;
  demo?: string;
  category: 'ML/AI' | 'Full-Stack' | 'Simulation/Design';
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period?: string;
  gpa?: string;
}

export interface CertificationItem {
  title: string;
  status: 'Completed' | 'In Progress';
  organization: string;
  link?: string;
}

export interface ResumeData {
  name: string;
  title: string;
  aboutMe: string;
  contact: {
    email: string;
    phone: string;
    location: string;
    linkedin: string;
    github: string;
    medium: string;
    resumeUrl: string;
  };
  skills: {
    category: string;
    items: { name: string; proficiency: number }[]; // proficiency as percentage
  }[];
  experience: ExperienceItem[];
  projects: ProjectItem[];
  education: EducationItem[];
  certifications: CertificationItem[];
  statistics: {
    label: string;
    value: number;
    suffix: string;
  }[];
}

export const resumeData: ResumeData = {
  name: "Atiendriya Verma",
  title: "Data Analyst & Full-Stack Developer",
  aboutMe: "Computer Science postgraduate specializing in data analytics and full-stack development. Proficient in Python, JavaScript, and SQL, with expertise in creating scalable web applications and managing databases such as MySQL and Django. Experienced in breaking down complex technical concepts into accessible insights through writing, fostering a deeper understanding of advanced technologies.",
  contact: {
    email: "atiendriyav1086@gmail.com",
    phone: "+91 62655 44370",
    location: "Moradabad, Uttar Pradesh, India - 244001",
    linkedin: "https://www.linkedin.com/in/atiendriya-verma/",
    github: "https://github.com/AtiendriyaV",
    medium: "https://medium.com/@atiendriyaverma",
    resumeUrl: "https://drive.google.com/file/d/1ZrZ35lbec256-gkyGmgmf6GPOamHQ2QP/view?usp=drive_link"
  },
  skills: [
    {
      category: "Data Analytics & ML",
      items: [
        { name: "Python", proficiency: 92 },
        { name: "Machine Learning", proficiency: 85 },
        { name: "Power BI", proficiency: 88 },
        { name: "Google Dashboard", proficiency: 82 },
        { name: "Excel", proficiency: 85 },
        { name: "R-Language", proficiency: 78 }
      ]
    },
    {
      category: "Full-Stack Development",
      items: [
        { name: "Django", proficiency: 90 },
        { name: "MySQL", proficiency: 88 },
        { name: "HTML/CSS", proficiency: 95 },
        { name: "JavaScript", proficiency: 90 },
        { name: "WordPress", proficiency: 80 }
      ]
    },
    {
      category: "Simulation & Tools",
      items: [
        { name: "Catia V5", proficiency: 85 },
        { name: "Ansys", proficiency: 80 },
        { name: "SolidWorks", proficiency: 75 },
        { name: "Google Search Console", proficiency: 82 }
      ]
    }
  ],
  experience: [
    {
      role: "Assistant Professor",
      company: "MIT Moradabad",
      location: "Moradabad, India",
      period: "Oct 2025 - May 2026",
      highlights: [
        "Effectively refine and deliver placement workshops and technical skill enhancement programs for 3rd and 4th year students.",
        "Combine hands-on projects, targeted industry modules, soft skills training, and real-world exposure to maximize student employability.",
        "Focus on actionable learning and personalized career guidance."
      ],
      technologies: ["Public Speaking", "Placement Training", "Curriculum Design", "Mentoring"]
    },
    {
      role: "Web & Data Analyst",
      company: "Atlus LifeScience",
      location: "Remote/Hybrid",
      period: "Oct 2024 - Oct 2025",
      highlights: [
        "Conducted detailed web performance analysis using Google Search Console to monitor site traffic, identify technical issues, and implement SEO improvements.",
        "Managed WordPress functionality, updating plugins, custom themes, and page content to ensure optimal site responsiveness and security.",
        "Leveraged Power BI and Microsoft Excel for tracking and visualizing clinical and organizational data, generating key analytics reports.",
        "Maintained overall website functionality and usability."
      ],
      technologies: ["Google Search Console", "WordPress", "Power BI", "Excel", "Data Visualization"]
    },
    {
      role: "Web Application Developer",
      company: "NIC (National Informatics Centre), Meity",
      location: "New Delhi, India",
      period: "Dec 2023 - Oct 2024",
      highlights: [
        "Worked on the project 'IAMS' (Internal Audit Management System), which records and tracks internal audit activities, reports, and administrative tasks for government functions.",
        "Designed and built database-driven workflows using Django and SQL, ensuring secure and high-speed data entry and validation.",
        "Implemented robust database models and queries to streamline data retrieval and system reliability, enhancing internal workflow audit efficiency."
      ],
      technologies: ["Django", "Python", "SQL", "HTML5/CSS3", "JavaScript", "Relational Databases"]
    },
    {
      role: "Engineering Intern",
      company: "Indian Glycol Limited",
      location: "Kashipur, India",
      period: "Sep 2021 - Oct 2021",
      highlights: [
        "Studied brake fluid composition and its critical role in hydraulic brake systems, implementing standard check-ups and diagnostic routines.",
        "Conducted routine inspections, monitored fluid levels, checked for contaminants, and resolved pressure issues inside hydraulic lines.",
        "Diagnosed brake failures through root cause analysis, addressing fluid degradation, leaks, and component wear."
      ],
      technologies: ["Hydraulic Systems", "Root Cause Analysis", "Mechanical Inspections", "Troubleshooting"]
    },
    {
      role: "CATIA-V5 Trainee",
      company: "Govt. Of Odisha",
      location: "Odisha, India",
      period: "Feb 2021 - Mar 2021",
      highlights: [
        "Specialized in advanced surface modeling and parametric design using Catia V5 to create intricate geometric parts and optimize workflows.",
        "Configured assembly layouts, performed kinematic analysis, and simulated motions to evaluate mechanical constraints.",
        "Ensured design compliance with rigid industry engineering standards and ran component optimization stress tests."
      ],
      technologies: ["Catia V5", "Parametric Design", "Kinematic Analysis", "Simulation"]
    }
  ],
  projects: [
    {
      title: "Titanic Survival Prediction Model",
      period: "Nov 2025",
      description: [
        "Built a predictive classification model using Kaggle's classic dataset to predict passenger survival outcomes.",
        "Applied strong tabular feature engineering including passenger titles, family sizes, cabin decks, and fare distributions.",
        "Tuned and utilized the CatBoost classifier, achieving an accuracy range of ~80-84% through 5-fold cross-validation."
      ],
      technologies: ["Python", "CatBoost", "Machine Learning", "Feature Engineering", "Pandas", "Scikit-Learn"],
      category: "ML/AI"
    },
    {
      title: "Analysis of Renewable Energy Consumption",
      period: "Jan 2024 - May 2024",
      description: [
        "Developed deep predictive forecasting models for renewable energy consumption trends to promote sustainable design.",
        "Leveraged TensorFlow and Python for time-series forecasting and regression modeling.",
        "Utilized GitHub to facilitate version control, collaborative pipeline improvements, and scenario planning datasets."
      ],
      technologies: ["TensorFlow", "Python", "Data Analysis", "Predictive Modeling", "GitHub", "Data Visualization"],
      category: "ML/AI"
    },
    {
      title: "Text to Image Generation System",
      period: "Jul 2023 - Dec 2024",
      description: [
        "Designed and optimized generative modeling systems incorporating Deep Convolutional GANs (DCGANs) and Variational Quantum Autoencoders (VAEs).",
        "Combined state-of-the-art CLIP-based embeddings to align textual descriptions with visual outputs for realistic, high-fidelity synthesis.",
        "Implemented training pipelines, debugging issues like mode collapse via rigorous model diagnostics and root cause analyses."
      ],
      technologies: ["Deep Learning", "DCGANs", "Quantum VAEs", "CLIP", "PyTorch", "Generative AI"],
      category: "ML/AI"
    },
    {
      title: "Health Care Assistant",
      period: "Sep 2023 - Jun 2024",
      description: [
        "Developed an embedded sensor tracking system utilizing machine learning to improve driver safety.",
        "Captured and processed heart rates and oxygen saturation levels in real-time from fingerprint-style optical sensors.",
        "Created predictive alarm algorithms that trigger immediate warnings upon detecting cardiac anomalies or oxygen dips."
      ],
      technologies: ["Machine Learning", "Sensors", "Predictive Analytics", "Python", "Signal Processing", "Embedded Logic"],
      category: "Full-Stack"
    },
    {
      title: "Shape Optimization of Airship Envelope",
      period: "May 2021 - Mar 2022",
      description: [
        "Conducted multi-objective shape optimization using Ansys simulation environments based on aerodynamic equations.",
        "Built regression models using machine learning to predict lift-to-drag coefficients based on variations in envelope curvature.",
        "Identified key geometric parameters that improved structural integrity while reducing drag forces by significant percentages."
      ],
      technologies: ["Ansys", "Aerodynamics", "Simulation", "Machine Learning", "SolidWorks", "Python"],
      category: "Simulation/Design"
    }
  ],
  education: [
    {
      degree: "Master's Of Technology (M.Tech)",
      institution: "VIT Chennai (Vellore Institute of Technology)",
      location: "Chennai, India"
    },
    {
      degree: "Bachelor's Of Technology (B.Tech)",
      institution: "VIT Bhopal (Vellore Institute of Technology)",
      location: "Bhopal, India"
    }
  ],
  certifications: [
    {
      title: "Microsoft AI and Machine Learning Certification",
      status: "In Progress",
      organization: "Microsoft"
    },
    {
      title: "Google Data Analytics Professional Certificate",
      status: "In Progress",
      organization: "Google"
    },
    {
      title: "Python for AI, Machine Learning and Deep Learning",
      status: "Completed",
      organization: "IIT Kanpur"
    },
    {
      title: "Data Analytics Career Experience",
      status: "Completed",
      organization: "Tata Forge"
    },
    {
      title: "Power BI Badges and Skills Achievement",
      status: "Completed",
      organization: "Microsoft"
    }
  ],
  statistics: [
    { label: "Years of Experience", value: 3, suffix: "+" },
    { label: "Projects Completed", value: 12, suffix: "+" },
    { label: "Students Mentored", value: 200, suffix: "+" },
    { label: "Technologies Mastered", value: 15, suffix: "" }
  ]
};
