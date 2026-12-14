import mirzotest from './assets/projects/mirzotest.webp'
import oqtepa from './assets/projects/oqtepa.webp'
import mern from './assets/projects/mern.webp'
import uzmm from './assets/projects/uzmm.webp'
import robotics from './assets/projects/robotics.webp'
import quiz from './assets/projects/quiz.webp'
import burgerking from './assets/projects/burgerking.webp'

export const CONTACT = {
  email: 'shohruhmirzonumonjonov@gmail.com',
  phone: '+998 94 828 52 28',
  phoneHref: 'tel:+998948285228',
  telegram: 'https://t.me/Shohruhmirzo03',
  telegramHandle: '@Shohruhmirzo03',
  github: 'https://github.com/DevShohruhmirzo',
  linkedin: 'https://www.linkedin.com/in/shohruhmirzo-nomonjonov',
  instagram: 'https://instagram.com/shohruhmirzo_dev',
  cv: '/Shohruhmirzo-Nomonjonov-CV.pdf',
}

const GH = 'https://github.com/DevShohruhmirzo/'

// `key` matches the translation keys in i18n.jsx (projects.items.<key>)
export const PROJECTS = [
  {
    key: 'mirzotest',
    title: 'MirzoTest',
    category: 'fullstack',
    image: mirzotest,
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT', 'i18n'],
    live: 'https://mirzotest.vercel.app',
    code: GH + 'mirzotest',
    featured: true,
  },
  {
    key: 'oqtepa',
    title: 'Oqtepa Lavash',
    category: 'fullstack',
    image: oqtepa,
    tech: ['React', 'Redux', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    live: 'https://oqtepa-lavash-kappa.vercel.app',
    code: GH + 'oqtepa-lavash',
    featured: true,
  },
  {
    key: 'exam',
    title: 'Online Exam System',
    category: 'fullstack',
    image: null,
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
    live: 'https://online-exam-system-mu-bay.vercel.app',
    code: GH + 'online-exam-system',
    featured: true,
  },
  {
    key: 'mern',
    title: 'MERN Products',
    category: 'fullstack',
    image: mern,
    tech: ['React', 'Vite', 'Express', 'MongoDB', 'Joi'],
    live: 'https://mern-products-app-two.vercel.app',
    code: GH + 'mern-products-app',
  },
  {
    key: 'uzmm',
    title: 'UZMM Marketplace',
    category: 'react',
    image: uzmm,
    tech: ['React', 'Redux', 'Swiper'],
    live: 'https://uzmm-marketplace.vercel.app',
    code: GH + 'uzmm-marketplace',
  },
  {
    key: 'robotics',
    title: 'JustRobotics',
    category: 'react',
    image: robotics,
    tech: ['React', 'Vite', 'Swiper', 'i18n'],
    live: 'https://just-robotics.vercel.app',
    code: GH + 'justRobotics',
  },
  {
    key: 'quiz',
    title: 'Quiz App',
    category: 'react',
    image: quiz,
    tech: ['React', 'React Router', 'Confetti'],
    live: 'https://quiz-app-theta-three-65.vercel.app',
    code: GH + 'quiz-app',
  },
  {
    key: 'burger',
    title: 'Burger King Landing',
    category: 'html',
    image: burgerking,
    tech: ['HTML', 'CSS', 'Responsive'],
    live: 'https://burgerking-brown.vercel.app',
    code: GH + 'BurgerKing',
  },
]

// period strings are kept language-neutral; role/org/points come from i18n
export const EXPERIENCE = [
  { key: 'ithouse', org: 'IT House Education', period: { en: 'Jun 2025 – Present', uz: '2025-yil iyun – hozirgacha' }, current: true },
  { key: 'target', org: 'Target IT School', period: { en: 'Sep 2024 – Sep 2026', uz: '2024-yil sentyabr – 2026-yil sentyabr' } },
  { key: 'fastech', org: 'Fastech IT Academy', period: { en: 'Dec 2023 – Sep 2024', uz: '2023-yil dekabr – 2024-yil sentyabr' } },
  { key: 'fanlar', org: 'Fanlar Dunyosi', period: { en: 'Nov 2023 – Jul 2024', uz: '2023-yil noyabr – 2024-yil iyul' } },
]

export const CERTIFICATES = [
  {
    title: 'Meta Front-End Developer',
    issuer: 'Meta · Coursera',
    date: { en: 'Sep 2025', uz: '2025-yil sentyabr' },
    url: 'https://coursera.org/verify/professional-cert/2H8MKWU6FL3L',
    color: '#4f8cff',
  },
  {
    title: 'JavaScript Essentials 2',
    issuer: 'Cisco Networking Academy',
    date: { en: 'Nov 2026', uz: '2026-yil noyabr' },
    url: null,
    color: '#22d3ee',
  },
]
