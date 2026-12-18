export const email = "vipinsh2003@gmail.com";
export const github = "https://github.com/vipin03sh31";
export const linkedin = "https://www.linkedin.com/in/vipin-sharma-64a1492a9/";
export const resume = "/Vipin-Sharma-Resume.pdf";

export const navigation = [
  ["home", "Home"], ["about", "About"], ["skills", "Skills"],
  ["experience", "Experience"], ["projects", "Projects"],
  ["education", "Education"], ["contact", "Contact"]
];

export type Project = {
  id: string;
  title: string;
  type: string;
  image: string;
  alt: string;
  description: string;
  details: string[];
  stack: string[];
  repo: string;
  demo?: string;
};
export const projects: Project[] = [
  {
    id: "doctime", title: "DocTime", type: "Full-stack web app",
    image: "/images/doctime.jpg", alt: "DocTime homepage with its doctor appointment booking screen",
    description: "A doctor appointment platform with separate interfaces for patients, doctors and administrators.",
    details: [
      "I built three interfaces that share appointment data. Each role has its own set of protected routes, with separate middleware to check access using JSON Web Tokens.",
      "I used MongoDB and Mongoose to manage users, doctors and appointments, and built REST APIs for appointment operations."
    ],
    stack: ["React.js","Node.js","Express.js","MongoDB","Mongoose","JWT"],
    repo: github+"/DocTime-Web", demo: "https://doc-time-rust.vercel.app/"
  },
  {
    id: "analytics", title: "Sales & Customer Analytics", type: "Data analysis",
    image: "/images/analytics.jpg", alt: "Monthly revenue trend chart from the synthetic sales dataset",
    description: "I used SQL and Python to examine customer and product performance across 1,000 synthetic sales orders.",
    details: [
      "I designed a SQLite database with four related tables. I used JOINs, common table expressions, GROUP BY, HAVING and window functions to explore customer purchases and product performance.",
      "I analysed the data in Python with Pandas and NumPy, plotted trends with Matplotlib and Seaborn, and produced Excel reports using OpenPyXL."
    ],
    stack: ["SQL","Python","SQLite","Pandas","NumPy","Matplotlib","Seaborn","OpenPyXL"],
    repo: github+"/Sales-Customer-Analytics"
  },
  {
    id: "carevault", title: "CareVault", type: "Full-stack web app",
    image: "/images/carevault.jpg", alt: "CareVault homepage with the family care plan preview",
    description: "A shared place for families to organise prescriptions, medicine supplies, dosages and treatment schedules.",
    details: [
      "I integrated GPT-4o-mini to read medicine information from prescription images and used Cloudinary to store the images. In-app notifications remind family members about medicines and treatments.",
      "I built cookie-based JWT authentication, used bcryptjs for password hashing and managed family and treatment records with MongoDB and Mongoose."
    ],
    stack: ["Next.js","JavaScript","React.js","MongoDB","OpenAI API","Tailwind CSS","Cloudinary","Mongoose","JWT","bcryptjs"],
    repo: github+"/CareVault", demo: "https://care-vault-sigma.vercel.app/"
  },
  {
    id: "python", title: "Contact Book & Expense Tracker", type: "Python applications",
    image: "/images/python.jpg", alt: "Expense Tracker source code showing the SQLite database setup",
    description: "Two Python tools I built at Cantilever Technologies to manage contacts and track everyday expenses.",
    details: [
      "For the Expense Tracker, I connected a Tkinter interface to SQLite3. Users can add, filter and delete expenses and export their records to CSV.",
      "I built the Contact Book using Python file handling and database integration. I also implemented input validation and exception handling, and tracked changes with Git and GitHub."
    ],
    stack: ["Python","Tkinter","SQLite3","CSV","Git","GitHub"],
    repo: github+"/cantilever"
  }
];

export const groups = [
  ["Programming languages", ["Python", "SQL", "C++", "JavaScript"]],
  ["Frameworks", ["React.js", "Node.js", "Express.js", "FastAPI", "Next.js"]],
  ["Databases", ["MySQL", "SQLite3", "MongoDB", "Redis"]],
  ["Python libraries", ["Pandas", "NumPy", "Matplotlib", "Seaborn"]],
  ["Data analytics", ["Data manipulation", "Data visualisation", "Statistics", "Statistical modelling"]],
  ["Tools & platforms", ["Microsoft Excel", "Google Sheets", "Git", "GitHub", "VS Code"]],
  ["Core concepts", ["DBMS", "CRUD operations", "Data structures & algorithms", "Object-oriented programming", "REST APIs"]]
] as const;
