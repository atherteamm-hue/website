export interface TeamMember {
  id: number;
  name: string;
  role: string;
  major: string;
  description: string;
  linkedin: string;
  github: string;
  instagram: string;
  youtube: string;
  website: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
}

import awsImg from '../../members photos/Aws gharaibeh.webp';
import noorImg from '../../members photos/noor ibrrahim.webp';
import ahmadImg from '../../members photos/Ahamd Radhwan.webp';
import ansamImg from '../../members photos/ansam tayeh.webp';
import anasImg from '../../members photos/Anas majdi.webp';
import mohammadImg from '../../members photos/Mohammad abuelyan.webp';
import abdalrhmanImg from '../../members photos/Abdalrhman Abdorabbeh.webp';
import abdullahImg from '../../members photos/Abdullah bsaiso.webp';
import adnanImg from '../../members photos/Adnan abusamaha.webp';
import bahaaImg from '../../members photos/Bahaa Alsaeed.webp';

export const TEAM_MEMBERS = [
  {
    id: 1,
    name: "Aws Gharaibeh",
    role: "Chair of the Team",
    major: "Mechatronics Engineering ∙ 4th Year",
    description: "A versatile mechatronics engineer bridging the worlds of hardware, embedded intelligence, and mechanical design. Proficient in SolidWorks, 3D printing prototyping, and C++ programming for autonomous robotics and embedded systems. Alongside his technical expertise, he is an accomplished author and content creator, leveraging precision and creative vision to design, build, and document innovative engineering solutions.",
    linkedin: "https://www.linkedin.com/in/aws-gharaibeh-ba1755332?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
    github: "",
    instagram: "",
    youtube: "",
    website: "",
    image: awsImg, imageWidth: 800, imageHeight: 800
  },
  {
    id: 2,
    name: "Noor Ibrahim",
    role: "Chairwoman",
    major: "Mechatronics Engineering ∙ 4th Year",
    description: "A fourth-year Mechatronics Engineering student with a strong foundation in C++ programming and currently expanding her skills in Python. Passionate about robotics and automation. Actively involved in scientific volunteering and educational activities in schools . An IEEE member and former member of Gloob Jordan, an astronomy-focused team, combining technical interests with a passion for science, innovation, and community engagement.",
    linkedin: "https://www.linkedin.com/in/noor-abu-snaina-782075421?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
    github: "",
    instagram: "",
    youtube: "",
    website: "",
    image: noorImg, imageWidth: 510, imageHeight: 584
  },
  { 
    id: 3, 
    name: "Ahmad Radwan", 
    role: "Vice-Chairman", 
    major: "Mechatronics Engineering ∙ 3rd Year", 
    description: "Responsible for organizing and managing Athar workshops, contributing to the team’s educational and technical activities. Good proficiency in C++, with a growing interest in embedded systems and a passion for exploring the integration of software with hardware and intelligent technologies.", 
    linkedin: "https://www.linkedin.com/in/ahmad-radwan-a581b1328/", 
    github: "https://github.com/Ahmad06-Radwan",
    instagram: "",
    youtube: "",
    website: "",
    image: ahmadImg, imageWidth: 588, imageHeight: 739 
  },
  { 
    id: 4, 
    name: "Ansam Tayeh", 
    role: "Vice-Chairwoman", 
    major: "Mechatronics Engineering ∙ 4th Year", 
    description: "A strong academic background in electronics, circuit analysis, and control systems. Skilled in C++ programming and passionate about developing efficient, hardware-software integrated solutions.", 
    linkedin: "https://www.linkedin.com/in/ansam-tayeh-bb60903b0?utm_source=share_via&utm_content=profile&utm_medium=member_ios", 
    github: "",
    instagram: "",
    youtube: "",
    website: "",
    image: ansamImg, imageWidth: 900, imageHeight: 1200 
  },
  { 
    id: 5, 
    name: "Anas Majdi", 
    role: "Head of Media", 
    major: "Mechatronics Engineering ∙ 3rd Year", 
    description: "Head of ATHAR’s Media Team and the creative mastermind behind this digital platform. Anas is a Mechatronics engineering student with strong C++ skills, aspiring to dive deep into Embedded Systems. He is also a passionate tutor for engineering subjects, perfectly blending his love for technical logic with digital content management.", 
    linkedin: "https://www.linkedin.com/in/anas-majdi-80863a384/", 
    github: "https://github.com/AnasMajdi",
    instagram: "",
    youtube: "",
    website: "",
    image: anasImg, imageWidth: 900, imageHeight: 900 
  },
  { 
    id: 6, 
    name: "Mohammad AbuElyan", 
    role: "Academic Leader", 
    major: "Mechatronics Engineering ∙ 4th Year", 
    description: "Ranked first in his academic cohort, he is the architect and visionary behind his own academic website, MAE Academy. Specializing in control systems, dynamic modeling, and industrial automation, he seamlessly bridges the gap between rigorous mathematical theory and intuitive web simulations. Driven by educational impact, he actively empowers thousands of engineering students through his custom-built digital platform, authored laboratory manuals, and visual computing.", 
    linkedin: "https://www.linkedin.com/in/mohammad-abuelyan-368ab8384/", 
    github: "",
    instagram: "https://www.instagram.com/mae.academy/",
    youtube: "",
    website: "https://maeacademy.org/about",
    image: mohammadImg, imageWidth: 900, imageHeight: 887 
  },
  { 
    id: 7, 
    name: "Abdalrhman Abdorabeh", 
    role: "Technical Leader", 
    major: "Mechatronics Engineering ∙ 4th Year", 
    description: "A passionate mechatronics engineer and driving force in our technical office, specializing in editing, motion graphics, and 3D modeling. He has a passion for learning robotics, embedded systems, and more, but his greatest focus is Linux. He always keeps looking forward and continuously expands his technical horizons.", 
    linkedin: "https://www.linkedin.com/in/abdalrhman-abdorabbeh-b3b170368/", 
    github: "https://github.com/abdoman-A4",
    instagram: "",
    youtube: "",
    website: "",
    image: abdalrhmanImg, imageWidth: 451, imageHeight: 532 
  },
  { 
    id: 8, 
    name: "Abdullah Bsaiso", 
    role: "Mechanical Technical Leader", 
    major: "Mechatronics Engineering ∙ 3rd Year", 
    description: "The mastermind behind our website, digital media specialist (motion graphics & photo manipulation), and CSWA-certified SolidWorks modeler. Proficient in C++ and expanding into embedded systems and machine learning to integrate mechanical design with smart tech.", 
    linkedin: "https://www.linkedin.com/in/abdullah-bsaiso-a56023321/", 
    github: "https://github.com/Abooubaker",
    instagram: "",
    youtube: "https://www.youtube.com/@AboBaker-e",
    website: "",
    image: abdullahImg, imageWidth: 400, imageHeight: 545 
  },
  { 
    id: 9, 
    name: "Adnan Abu Samaha", 
    role: "Electrical & Electronics Technical Lead | PR Team Leader", 
    major: "Mechatronics Engineering ∙ 3rd Year", 
    description: "He served as the head of the club's Public Relations team and as the technical lead for electrical and electronics solutions. His responsibilities included drafting the club's bylaws, establishing its administrative and organizational structure, and coordinating administrative board meetings. Additionally, he organized internal workshops and training courses and represented various teams in competitions such as the Maze Robot and Line-Following Robot challenges. Adnan possesses expertise in electrical power, control systems, electronics, and the design of electrical drive circuits and automated control systems; he has also conducted numerous training courses in the fields of electrical and electronic engineering.", 
    linkedin: "https://www.linkedin.com/in/eng-adnan-abu-samaha25/", 
    github: "", 
    instagram: "", 
    youtube: "",
    website: "",
    image: adnanImg, imageWidth: 400, imageHeight: 400 
  },
  { 
    id: 10, 
    name: "Bahaa Alsaeed", 
    role: "Software Technical Leader", 
    major: "Mechatronics Engineering ∙ 3rd Year", 
    description: "The software backbone of our team, specializing in C++ and Python, with a strong foundation in electronics and experience with MATLAB and Simulink. Currently expanding his expertise in STM32 embedded systems, bridging the gap between software, hardware, and intelligent robotics. As the Software Technical Leader, he leads the development and integration of our team’s software systems.", 
    linkedin: "https://www.linkedin.com/in/bahaa-alsaeed-abb301369/", 
    github: "https://github.com/bahaa0alsaeed", 
    instagram: "", 
    youtube: "",
    website: "",
    image: bahaaImg, imageWidth: 900, imageHeight: 1200 
  }
];

