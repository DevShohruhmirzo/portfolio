import { motion } from 'framer-motion'
import { FiLayout, FiServer, FiTool } from 'react-icons/fi'
import {
  SiBootstrap, SiCss, SiExpress, SiFirebase, SiGit, SiGithub, SiHtml5, SiJavascript, SiJsonwebtokens,
  SiMongodb, SiMui, SiNextdotjs, SiNodedotjs, SiNpm, SiPostman, SiReact, SiRedux, SiRender, SiSass,
  SiVercel, SiVite,
} from 'react-icons/si'
import { TbApi } from 'react-icons/tb'
import Reveal from './Reveal'
import { useI18n } from '../i18n'

const GROUPS = [
  {
    key: 'frontend',
    icon: <FiLayout />,
    items: [
      ['HTML5', <SiHtml5 color="#e34f26" />],
      ['CSS3', <SiCss color="#1572b6" />],
      ['SCSS', <SiSass color="#cc6699" />],
      ['JavaScript', <SiJavascript color="#f7df1e" />],
      ['React', <SiReact color="#61dafb" />],
      ['Redux Toolkit', <SiRedux color="#764abc" />],
      ['Next.js', <SiNextdotjs />],
      ['Bootstrap', <SiBootstrap color="#7952b3" />],
      ['Material UI', <SiMui color="#007fff" />],
      ['Vite', <SiVite color="#a855f7" />],
    ],
  },
  {
    key: 'backend',
    icon: <FiServer />,
    items: [
      ['Node.js', <SiNodedotjs color="#5fa04e" />],
      ['Express.js', <SiExpress />],
      ['MongoDB', <SiMongodb color="#47a248" />],
      ['Mongoose', <SiMongodb color="#880000" />],
      ['REST API', <TbApi color="#22d3ee" />],
      ['JWT', <SiJsonwebtokens color="#d63aff" />],
      ['Firebase', <SiFirebase color="#ffca28" />],
    ],
  },
  {
    key: 'tools',
    icon: <FiTool />,
    items: [
      ['Git', <SiGit color="#f05032" />],
      ['GitHub', <SiGithub />],
      ['Vercel', <SiVercel />],
      ['Render', <SiRender />],
      ['Postman', <SiPostman color="#ff6c37" />],
      ['npm', <SiNpm color="#cb3837" />],
    ],
  },
]

const MARQUEE = [SiReact, SiNodedotjs, SiMongodb, SiExpress, SiJavascript, SiHtml5, SiCss, SiRedux, SiNextdotjs, SiGit, SiVite, SiFirebase]

export default function Skills() {
  const { t } = useI18n()
  return (
    <section className="section" id="skills">
      <div className="container">
        <Reveal>
          <span className="kicker">{t.skills.kicker}</span>
          <h2 className="section-title">{t.skills.title}</h2>
        </Reveal>
        <div className="skills-grid">
          {GROUPS.map((g, gi) => (
            <Reveal key={g.key} delay={gi * 0.12} className="card skill-card">
              <h3>
                <span className="ic">{g.icon}</span> {t.skills.groups[g.key]}
              </h3>
              <div className="skill-list">
                {g.items.map(([name, icon], i) => (
                  <motion.div
                    key={name}
                    className="skill"
                    initial={{ opacity: 0, scale: 0.85 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + gi * 0.1 + i * 0.04 }}
                  >
                    {icon} {name}
                  </motion.div>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...MARQUEE, ...MARQUEE].map((Icon, i) => (
            <span key={i}>
              <Icon />
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
