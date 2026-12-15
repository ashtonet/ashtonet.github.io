import { motion } from 'framer-motion'
import { Award, ArrowUpRight, BadgeCheck, GraduationCap } from 'lucide-react'

const schools = [
  {
    range: '2025 — 2026',
    degree: 'M.S.E. Computer Engineering · Computer Vision Concentration',
    schools: [
      { name: 'University of Michigan Rackham Graduate School', href: 'https://rackham.umich.edu' },
      { name: 'College of Engineering', href: 'https://www.engin.umich.edu' },
    ],
    note: 'Summa cum laude, GPA 4.00 / 4.00, completed while working full-time at Amazon. Coursework spanned machine learning, robotic kinematics and dynamics, applied math for robotics, cryptography, quantum computing, and statistics with R.',
  },
  {
    range: '2022 — 2025',
    degree: 'B.S.E. Computer Science Engineering',
    schools: [{ name: 'University of Michigan College of Engineering', href: 'https://www.engin.umich.edu' }],
    note: 'Summa cum laude, GPA 3.8 / 4.0. Minor in International Engineering, with coursework in discrete math, data structures and algorithms, computer organization, operating systems, and web systems.',
  },
  {
    range: '2021 — 2022',
    degree: 'A.S.A. Liberal Arts',
    schools: [{ name: 'Northwestern Michigan College', href: 'https://www.nmc.edu' }],
    note: 'Summa cum laude, GPA 3.96 / 4.00. Completed an accelerated early-college foundation before transferring into engineering.',
  },
]

const certifications = [
  { title: 'Cybersecurity for Professionals', issuer: 'Stanford University', date: 'Dec 2026 — Present', inProgress: true },
  { title: 'Engineering Across Cultures', issuer: 'University of Michigan College of Engineering', date: 'Feb 2024' },
  { title: 'Understanding and Visualizing Data with Python', issuer: 'Coursera', date: 'Aug 2023', href: 'https://www.coursera.org/account/accomplishments/certificate/4S2MW9LSCTJC' },
  { title: 'Advanced Styling with Responsive Design', issuer: 'Coursera', date: 'Aug 2023', href: 'https://www.coursera.org/account/accomplishments/certificate/G8BQCKNRNECB' },
]

const scholarships = [
  'Mary Sue and Kenneth Coleman Student Scholarship',
  'Michigan Regents Merit Scholarship',
  'Riopelle/Dowden Technical Award',
  'Robert Paul Dost Award',
  'Ernest B. Isaacsen Award',
  'Guy M. Wilson Award',
  'Marilla Church of the Brethren Scholarship',
]

export default function Education() {
  return (
    <section id="education" className="section border-y border-white/[.05] bg-white/[.012]">
      <div className="shell">
        <div className="eyebrow">Education</div>
        <h2 className="section-title">A fast, focused foundation.</h2>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {schools.map((item, i) => (
            <motion.article
              key={item.degree}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * .08 }}
              className="glass card relative overflow-hidden p-6"
            >
              <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-[var(--accent-a)] to-[var(--accent-b)] opacity-80" />
              <div className="flex items-center justify-between gap-4">
                <div className="icon-box"><GraduationCap size={19} /></div>
                <span className="rounded-full border border-white/10 bg-white/[.04] px-3 py-1 text-xs font-semibold text-slate-300">{item.range}</span>
              </div>
              <h3 className="mt-7 text-lg font-semibold text-white">{item.degree}</h3>
              <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-indigo-300">
                {item.schools.map((school, index) => (
                  <span key={school.href} className="inline-flex items-center gap-2">
                    {index > 0 && <span className="text-slate-600">·</span>}
                    <a href={school.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 transition hover:text-white">
                      {school.name} <ArrowUpRight size={13} />
                    </a>
                  </span>
                ))}
              </p>
              <p className="mt-4 text-sm leading-6 text-slate-500">{item.note}</p>
            </motion.article>
          ))}
        </div>

        <div className="mt-16 grid gap-10 md:grid-cols-2">
          <div>
            <h3 className="text-lg font-semibold text-white">Certifications</h3>
            <div className="mt-5 grid gap-3">
              {certifications.map((cert, i) => (
                <motion.div key={cert.title} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .05 }} className="glass card flex items-start gap-4 p-5">
                  <div className="icon-box shrink-0"><BadgeCheck size={17} /></div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      {cert.href ? (
                        <a href={cert.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 font-semibold text-white transition hover:text-indigo-300">{cert.title}<ArrowUpRight size={13} /></a>
                      ) : (
                        <span className="font-semibold text-white">{cert.title}</span>
                      )}
                      {cert.inProgress && <span className="rounded-full border border-white/10 bg-white/[.04] px-2.5 py-0.5 text-[.65rem] font-semibold uppercase tracking-wider text-slate-400">In progress</span>}
                    </div>
                    <p className="mt-1 text-sm text-slate-500">{cert.issuer} · {cert.date}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white">Scholarships & honors</h3>
            <motion.div initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass card mt-5 p-6">
              <div className="flex items-start gap-4">
                <div className="icon-box shrink-0"><Award size={17} /></div>
                <div className="min-w-0">
                  <p className="text-sm leading-7 text-slate-400">{scholarships.join(' · ')}</p>
                  <p className="mt-4 text-sm leading-7 text-slate-400">Dean's List at the University of Michigan and Northwestern Michigan College.</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
