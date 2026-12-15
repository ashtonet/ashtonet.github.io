import { motion } from 'framer-motion'
import { BriefcaseBusiness, Building2, ExternalLink, MapPin } from 'lucide-react'

const experiences = [
  {
    role: 'Software Development Engineer', company: 'Amazon', type: 'Full-time', date: 'Sep 2024 — Present', location: 'New York, NY & Boston, MA · On-site',
    bullets: [
      'On a 12+ person team, build internal data platforms and services that measure engineering productivity and AI adoption across Amazon, used directly by Amazon leadership and Finance to make business decisions.',
      'In 2026, ranked in the top 5% of ~35,000 Amazon SDE IIs by merged code changes (570+ merges, 2.6× the SDE II average), plus 135 code reviews for teammates.',
      'Ran a 150-run experiment showing that standardized agent context files make AI agents more accurate and faster, raising accuracy from 76% to 100% with ~6× fewer tool calls, then rolled the files out to 20+ codebases.',
      'Scoped and built the data layer for an AI spend dashboard in ~4 weeks (14 tables, a 377B-row org hierarchy) released to 2,000+ leaders and Finance staff, which found 1,795 builders over the company AI limit.',
      'Built the per-employee data stack behind an internal AI assistant for ~310K employees, with Highly Confidential, self-only metrics reconciled to the leadership dashboard with zero difference across 190T tokens.',
      'Found and fixed a 77% token overcount and a seven-figure spend undercount in inherited AI cost data that had already reached leadership and Finance, then added source-to-target accuracy checks to every AI tool’s pipeline.',
      'Designed an autonomous coding agent that carries specified engineering tasks to a reviewed code change, with every safety guarantee (task assignment, merging, closing) enforced in deterministic code rather than by the model.',
      'Designed column-level privacy enforcement across Athena, Redshift, and Spark (18 protected columns, ~730 subscriptions), removing a multi-week privacy review for most consumers; adopted as a template by the Audible team.',
      'Self-initiated secure, natural-language data access for company leaders after noticing their questions often passed through two or three people before reaching an engineer; now used directly by Finance and a VP.',
      'Shipped launch-blocking fixes for Amazon’s annual developer survey (~100,000 responses a year) and resolved 141 on-call tickets (76 high-severity), supporting a launch with zero throttling at 513 requests per second.',
      'Built Kids Mode for Alexa’s smart-display home screen (React Native, Kotlin, TypeScript) on a 20+ engineer team, with a home-screen lock triggered by child voice and camera recognition.',
    ],
    skills: ['Python', 'SQL', 'AWS', 'Data Engineering', 'AI Agents', 'Security'], current: true,
  },
  {
    role: 'Software Engineer Intern', company: 'U.S. Army DEVCOM Ground Vehicle Systems Center', type: 'Internship', date: 'May 2024 — Jul 2024', location: 'Warren, Michigan · Hybrid',
    bullets: [
      'Designed databases for Jira tickets and hardware using MagicDraw and Excel.',
      'Wrote Python scripts to parse thousands of CSVs to update integrated networks in Jira.',
    ],
    skills: ['Python', 'MagicDraw', 'Databases'], url: 'https://gvsc.devcom.army.mil',
  },
  {
    role: 'Full Stack Developer', company: 'Madi Taylor Photo', type: 'Part-time', date: 'Jun 2022 — Jul 2024', location: 'Traverse City, Michigan',
    bullets: [
      'Built and maintained the company website with HTML, CSS, and JavaScript, including back-end payment processing and form validation.',
      'Partnered with a professional photographer on marketing imagery and a cohesive site experience.',
    ],
    skills: ['Full-Stack Development', 'HTML', 'CSS', 'JavaScript'], url: 'https://maditaylorphoto.com',
  },
]

export default function Experience() {
  return <section id="experience" className="section"><div className="shell">
    <div className="eyebrow">Experience</div><h2 className="section-title">Building for real-world scale.</h2>
    <div className="mt-10 grid gap-4">{experiences.map((item, index) => <motion.article key={`${item.company}-${item.role}`} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ delay: Math.min(index, 4) * .06 }} className={`glass card grid gap-5 p-6 md:grid-cols-[auto_1fr] md:p-8 ${item.current ? 'experience-current' : ''}`}>
      <div className="icon-box">{item.current ? <Building2 size={20} /> : <BriefcaseBusiness size={20} />}</div>
      <div className="min-w-0">
        <div className="flex flex-col justify-between gap-3 lg:flex-row lg:items-start"><div><div className="flex flex-wrap items-center gap-3"><h3 className="text-xl font-semibold text-white">{item.role}</h3><span className="pill">{item.type}</span>{item.current && <span className="experience-live"><i />Current</span>}</div>{item.url ? <a className="mt-1 inline-flex items-center gap-1.5 text-indigo-300 transition-colors hover:text-indigo-200" href={item.url} target="_blank" rel="noreferrer">{item.company}<ExternalLink size={13} aria-hidden="true" /></a> : <p className="mt-1 text-indigo-300">{item.company}</p>}</div><div className="shrink-0 text-sm text-slate-500">{item.date}</div></div>
        <p className="mt-4 flex items-center gap-2 text-xs text-slate-500"><MapPin size={13} />{item.location}</p>
        <ul className="mt-4 max-w-3xl space-y-2.5">{item.bullets.map((bullet) => <li key={bullet} className="flex gap-2.5 leading-7 text-slate-400"><span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-slate-600" />{bullet}</li>)}</ul>
        <div className="mt-5 flex flex-wrap gap-2">{item.skills.map((skill) => <span className="pill" key={skill}>{skill}</span>)}</div>
      </div>
    </motion.article>)}</div>
  </div></section>
}
