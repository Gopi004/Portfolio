// ─── Edit this file to personalize your portfolio content ───


export const TERMINAL_SCRIPT = [
  { type: 'cmd', text: 'whoami' },
  { type: 'out', text: 'Gopikrishna — Web Developer' },
  { type: 'cmd', text: 'cat interests.txt' },
  { type: 'out', text: 'web development · artificial intelligence · cybersecurity' },
  { type: 'cmd', text: './build_status.sh' },
  { type: 'ok', text: '✓ always open to collaborating on innovative projects and internship opportunities.' },
]

export const SKILL_GROUPS = [
  { title: 'LANGUAGES', items: ['Python', 'Java', 'C', 'C++'] },
  { title: 'FRONTEND', items: ['React', 'HTML5', 'CSS3', 'Tailwind', 'JavaScript'] },
  { title: 'BACKEND & DATA', items: ['FastAPI', 'MySQL'] },
  { title: 'TOOLS', items: ['Git', 'GitHub', 'VS Code'] },
]

export const PROJECTS = [
  {
    badge: 'Mini Project',
    title: 'Intelligent Traffic Light Control System ',
    desc: 'Developed an AI-driven Traffic Signal Control System using PPO with SUMO to optimize 8-phase junctions. It cuts waiting time plus CO2 emissions while providing instant priority for emergency vehicles and pedestrians.',
    links: [{ label: 'GitHub →', href: 'https://github.com/Gopi004/Traffic-Signal-Control-System' }],
  },
  {
    badge: 'Personal Project',
    title: 'AI Expense Auditor',
    desc: "A smart, full-stack solution designed to automate financial auditing and receipt verification using Generative AI.",
    links: [{ label: 'GitHub →', href: 'https://github.com/Gopi004/Expense-Auditor' }],
  },
  {
    badge: 'Web App',
    title: 'Product Delivery System',
    desc: 'Developed a responsive e-commerce frontend using React, featuring role-based authentication for customer, dealer and delivery personnel, with dynamic UI components alongside a RESTful API integration via Axios for seamless data synchronisation',
    links: [{ label: 'GitHub →', href: 'https://github.com/Gopi004/product-delivery-system' }],
  },
]

export const TIMELINE = [
  {
    date: '2023 — 2027',
    title: 'Govt. Model Engineering College',
    desc: 'B.Tech. in Computer Science & Engineering | CGPA: 9.09',
  },
  {
    date: '2021 - 2023',
    title: 'Holy Grace Academy',
    desc: 'Higher Secondary Education | Percentage: 94%',
  },
  {
    date: '2019 - 2021',
    title: 'Holy Grace Academy',
    desc: 'Secondary Education | 95.8%',
  },
]

export const CONTACT = {
  email: 'gopikrishnapramod@gmail.com',
  github: 'https://github.com/Gopi004',
  linkedin: 'https://www.linkedin.com/in/gopikrishnapramod/',
}
