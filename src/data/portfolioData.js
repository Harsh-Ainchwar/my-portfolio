export const personalInfo = {
  name: 'Harsh Ainchwar',
  shortName: 'Harsh',
  role: 'Aspiring Software Developer',
  headline: "Hi, I'm Harsh – Aspiring Software Developer.",
  intro:
    'I am a Computer Engineering student interested in software development and building practical web applications. I have experience with Java, JavaScript, and the MERN stack. I enjoy learning new technologies, solving problems, and developing useful applications.',
  email: 'harshainchwar246@gmail.com', // Replace with your actual email
  location: 'Baramati, Maharashtra, India',
  college:
    "Vidya Pratishthan's Kamalnayan Bajaj Institute of Engineering and Technology (VPKBIET), Baramati",
  resumeUrl: '/Harsh_Ainchwar_Resume.pdf', // Place your resume PDF in the public/ folder
  githubUrl: 'https://github.com/Harsh-Ainchwar', // Replace with your GitHub profile URL
  linkedinUrl: 'https://www.linkedin.com/in/harsh-ainchwar/', // Replace with your LinkedIn profile URL
};

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
];

export const aboutParagraphs = [
  "I am a Computer Engineering student at Vidya Pratishthan's Kamalnayan Bajaj Institute of Engineering and Technology (VPKBIET), Baramati, with a strong interest in software development and building practical web applications.",
  'My technical experience spans frontend interfaces with React.js and Tailwind CSS, backend services using Node.js and Express.js, and working with relational and NoSQL databases such as MySQL, PostgreSQL, and MongoDB. I also have a solid foundation in Java and JavaScript.',
  'I enjoy solving real-world problems through clean, maintainable code and am always eager to learn new technologies, explore better engineering practices, and contribute to meaningful software projects.',
];

export const skillCategories = [
  {
    title: 'Programming',
    skills: ['Java', 'JavaScript', 'Python', 'SQL'],
  },
  {
    title: 'Frontend',
    skills: ['HTML', 'CSS', 'React.js', 'Bootstrap', 'Tailwind CSS', 'EJS'],
  },
  {
    title: 'Backend',
    skills: [
      'Node.js',
      'Express.js',
      'REST APIs',
      'JWT',
      'Passport.js',

    ],
  },
  {
    title: 'Databases',
    skills: ['MongoDB', 'MongoDB Atlas', 'MySQL', 'PostgreSQL'],
  },
  {
    title: 'Tools',
    skills: ['Git', 'GitHub', 'Postman', 'VS Code', 'Vercel', 'Cloudinary'],
  },
];

export const projects = [

  {
    id: 'atithistay',
    title: 'AtithiStay – Accommodation Listing Application',
    description:
      'A full-stack accommodation listing web application supporting property listings, image uploads with Cloudinary, complete CRUD operations, and interactive map location features powered by Mapbox.',
    technologies: [
      'Node.js',
      'Express.js',
      'EJS',
      'MongoDB',
      'Cloudinary',
      'Mapbox',
    ],
    githubUrl: 'https://github.com/Harsh-Ainchwar/AtithiStay', // Replace with repository URL
    liveUrl: 'https://atithistay-c9wn.onrender.com', // Replace with live URL or leave empty
  },

  // {
  //   id: 'employix',
  //   title: 'Employix – HRM & CRM Portal',
  //   description:
  //     'A full-stack human resource and customer relationship management portal featuring employee management, JWT authentication, role-based access control, attendance tracking, leave management, and payroll-related modules.',
  //   technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT'],
  //   githubUrl: 'https://github.com/yourusername/employix', // Replace with repository URL
  //   liveUrl: '', // Add live URL if deployed
  // },

  {
    id: 'store-rating-system',
    title: 'Store Rating System',
    description:
      'A web application for managing stores and collecting user ratings, built with role-based authentication, password hashing using bcrypt, JWT session handling, and a relational MySQL database.',
    technologies: [
      'React.js',
      'Node.js',
      'Express.js',
      'MySQL',
      'JWT',
      'bcrypt',
    ],
    githubUrl: 'https://github.com/Harsh-Ainchwar/Store-Rating-System', // Replace with repository URL
    liveUrl: '',
  },
  // {
  //   id: 'metal-defect-detection',
  //   title: 'Real-Time Metal Surface Inspection & Defect Detection System',
  //   description:
  //     'An automated surface inspection system using YOLOv11 and FastAPI for real-time metal defect detection and GOOD/BAD classification, storing inspection records in MongoDB and streaming live dashboard updates over MQTT and WebSocket.',
  //   technologies: [
  //     'YOLOv11',
  //     'Python',
  //     'FastAPI',
  //     'MongoDB',
  //     'MQTT',
  //     'WebSocket',
  //   ],
  //   githubUrl: 'https://github.com/yourusername/metal-defect-detection', // Replace with repository URL
  //   liveUrl: '',
  // },
];

export const experiences = [
  {
    company: 'Anvistar ITS Private Limited',
    position: 'Full Stack Developer Intern',
    duration: 'June 2026 – September 2026',
    highlights: [
      'Gained practical experience in full-stack web development, working across frontend UI components and backend API integration.',
      'Designed and connected database schemas and RESTful endpoints to support core application workflows.',
      'Contributed to the development of the Employix HRM & CRM Portal, implementing features for employee management, role-based access, and attendance/leave modules.',
    ],
  },
];

export const educationList = [
  {
    degree: 'Bachelor of Engineering in Computer Engineering',
    institution:
      "Vidya Pratishthan's Kamalnayan Bajaj Institute of Engineering and Technology (VPKBIET), Baramati",
    type: 'Degree',
    details:
      'Focusing on core computer engineering fundamentals, data structures, algorithms, database management systems, and software engineering.',
  },
  {
    degree: 'Higher Secondary Certificate (12th)',
    institution: 'Shri Vidyawati Deodiya Vidyalaya and Junior College, Nagpur',
    type: 'Higher Secondary Education',
    details: 'Completed higher secondary education with a focus on Science, including Physics, Chemistry, and Mathematics along with an Computer Science Subject.',
  },
  {
    degree: 'Secondary School Certificate (10th)',
    institution: 'St. Francis English Medium School, Nagepalli',
    type: 'School Education',
    details: 'Completed secondary education with a foundation in mathematics, science, English, and other core subjects.',
  },

];

export const certificationsList = [
  {
    title: 'Full Stack Web Development',
    issuer: 'Apna College',
    date: '2025', // Optional: e.g., '2025'
    details:
      'Comprehensive training covering frontend development, backend APIs with Node.js and Express.js, databases, authentication, and full-stack project development.',
    certificateUrl: '', // Add your certificate link or PDF path (e.g., '/certificates/sigma-7.pdf')
  },
{
  title: 'Data Structures and Algorithms in Java',
  issuer: 'Apna College',
  date: '2026',
  details:
    'Comprehensive training covering Java programming, arrays, strings, recursion, sorting, searching, linked lists, stacks, queues, trees, graphs, and problem-solving techniques.',
  certificateUrl: '', // Add your certificate link or PDF path
},
];

// Replace these placeholders with your actual EmailJS credentials from https://www.emailjs.com/
export const emailJsConfig = {
  serviceId: 'service_9ofshsp',
  templateId: 'template_f5m44qp',
  publicKey: 'CRaL1pjs032x4-3DA',
};
