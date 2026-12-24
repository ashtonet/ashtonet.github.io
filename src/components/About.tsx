import { motion } from 'framer-motion'
import { ArrowUpRight, BookOpen, BrainCircuit, Camera, Code2, Database, Globe2, Languages, Map, Mountain, Users } from 'lucide-react'

const skills = [
  { icon: Code2, title: 'Software Engineering', text: 'Building production software with Python, React, APIs, automation, data pipelines, and reliability-focused engineering practices.' },
  { icon: BrainCircuit, title: 'Machine Learning', text: 'Training and evaluating models with Python, TensorFlow, Keras, optimization methods, and experiment-driven workflows.' },
  { icon: Camera, title: 'Computer Vision', text: 'Working with image-based models, visual datasets, ResNet-style architectures, geolocation tasks, and perception-focused research.' },
  { icon: Database, title: 'Data Engineering', text: 'Building data pipelines and models with SQL, dbt, Spark, Airflow, and Redshift, from ingestion through to reporting.' },
  { icon: Globe2, title: 'Geography', text: 'A lifelong interest in countries, territories, capitals, flags, borders, and the human context behind places.' },
  { icon: Map, title: 'Mapping', text: 'Building and thinking through map interfaces, globes, spatial data, coordinates, routes, and geolocation systems.' },
]

const facts = [
  { icon: Globe2, label: 'Travel', value: 'Visited 52 countries & territories', href: '#/travel' },
  { icon: Mountain, label: 'Outdoors', value: 'Backpacking and hiking' },
  { icon: Camera, label: 'Travel photography', value: 'Personal travel photo archive', href: '#/timeline' },
  { icon: Languages, label: 'Languages', value: 'English (native), German (B1), Spanish (A2)' },
]

const activities = [
  { name: 'Michigan Data Science Team', date: '2024', href: 'https://mdst.club' },
  { name: 'University of Michigan EV & Mobility Scholars', date: '2023 — 2026', href: 'https://mcity.umich.edu/what-mcity-offers/for-students/michigander-scholars-program/', note: 'A student program focused on electric vehicles, mobility systems, and transportation technology.' },
  { name: 'MHackers', date: '2022 — 2024', href: 'https://michhackers.com' },
  { name: 'FIRST Robotics', date: '2021 — 2022', href: 'https://www.firstinspires.org' },
]

const teaching = [
  {
    name: 'Peer Tutoring and Study Group Leadership',
    org: 'University of Michigan',
    bullets: [
      'Tutored peers in mathematics, computer science, and related technical coursework, supporting problem solving, conceptual review, and exam preparation.',
      'Led university computer science study groups ranging from approximately 4–20 students, coordinating review sessions around programming, algorithms, systems, and theory coursework.',
    ],
  },
  {
    name: 'Engineering Mentoring & Onboarding',
    org: 'AWS',
    bullets: [
      'Mentored and onboarded 3 new-graduate engineers and 1 intern into team codebases, operational practices, software delivery workflows, and engineering standards.',
      'Onboarded 3 senior leaders and 2 Finance staff onto AI-assisted data tooling so they could run their own analyses.',
    ],
  },
]

export default function About() {
  return (
    <section id="about" className="section overflow-hidden border-t border-white/[.05]">
      <div className="shell relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_.85fr] lg:gap-16">
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .25 }}>
            <div className="eyebrow">About</div>
            <h2 className="section-title">Engineering and<br /><span className="text-slate-500">applied research.</span></h2>
            <div className="mt-8 max-w-2xl">
              <p className="text-lg leading-8 text-slate-300">I’m a software engineer based in New York City, currently building large-scale systems at AWS. My work sits where rigorous computer science meets production engineering.</p>
              <p className="mt-5 leading-7 text-slate-400">My academic work at the University of Michigan spanned computer science, computer engineering, and international engineering. I’m drawn to machine learning, computer vision, AI agents, optimization, robotics, distributed systems, geography, and mapping, especially ideas that can move from a prototype into something dependable and widely useful.</p>
            </div>
          </motion.div>

          <motion.div className="about-photo-wrap" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .3 }} transition={{ delay: .1 }}>
            <a className="about-portrait block" href="/ashton_pfp.jpg" target="_blank" rel="noreferrer" aria-label="View the full photograph of Ashton Thomas">
              <img src="/ashton_pfp.jpg" alt="Ashton Thomas" loading="lazy" />
            </a>
          </motion.div>
        </div>

        <div className="mt-14 grid gap-3 md:grid-cols-2 lg:grid-cols-4">
          {facts.map(({ icon: Icon, label, value, href }, index) => {
            const MotionTag = href ? motion.a : motion.div
            return (
              <MotionTag
                key={label}
                {...(href ? { href } : {})}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * .06 }}
                className={`glass card flex items-center gap-4 p-5${href ? ' transition hover:border-white/20' : ''}`}
              >
                <div className="icon-box"><Icon size={18} /></div>
                <div>
                  <div className="text-xs uppercase tracking-[.12em] text-slate-600">{label}</div>
                  <div className="mt-1 text-sm text-slate-200">{value}</div>
                </div>
              </MotionTag>
            )
          })}
        </div>

        <div className="mt-20">
          <div className="eyebrow">Skills & interests</div>
          <h3 className="mt-3 text-3xl font-semibold tracking-[-.04em] text-white">Core skills and tools.</h3>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {skills.map(({ icon: Icon, title, text }, index) => (
              <motion.article key={title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .05 }} className="glass card p-5">
                <div className="icon-box"><Icon size={18} /></div>
                <h4 className="mt-5 font-semibold text-white">{title}</h4>
                <p className="mt-2 text-sm leading-6 text-slate-500">{text}</p>
              </motion.article>
            ))}
          </div>
        </div>

        <div className="mt-20">
          <div className="eyebrow">Leadership & activities</div>
          <h3 className="mt-3 text-3xl font-semibold tracking-[-.04em] text-white">Clubs and other activities.</h3>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {activities.map((item, index) => (
              <motion.a href={item.href} target="_blank" rel="noreferrer" key={item.name} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .05 }} className="glass card group flex items-start gap-4 p-5 transition hover:border-white/20">
                <div className="icon-box shrink-0"><Users size={17} /></div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-white transition group-hover:text-indigo-300">{item.name}<ArrowUpRight size={13} /></span>
                  </div>
                  <p className="mt-1 text-sm text-slate-500">{item.date}</p>
                  {item.note && <p className="mt-2 text-sm leading-6 text-slate-500">{item.note}</p>}
                </div>
              </motion.a>
            ))}
          </div>
        </div>

        <div className="mt-20">
          <div className="eyebrow">Teaching & mentoring</div>
          <h3 className="mt-3 text-3xl font-semibold tracking-[-.04em] text-white">Study groups, and onboarding.</h3>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {teaching.map((item, index) => (
              <motion.div key={item.name} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .05 }} className="glass card flex items-start gap-4 p-5">
                <div className="icon-box shrink-0"><BookOpen size={17} /></div>
                <div className="min-w-0">
                  <div className="font-semibold text-white">{item.name}</div>
                  <p className="mt-1 text-sm text-slate-500">{item.org}</p>
                  <ul className="mt-3 space-y-2">
                    {item.bullets.map((bullet) => <li key={bullet} className="flex gap-2.5 text-sm leading-6 text-slate-400"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-slate-600" />{bullet}</li>)}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
