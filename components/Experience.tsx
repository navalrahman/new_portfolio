'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Briefcase, Calendar, MapPin } from 'lucide-react'

const experiences = [
  {
    title: "Frontend Developer",
    company: "HeyBobo",
    period: "Jul 2025 – Mar 2026",
    location: "Bangalore",
    bullets: [
      "Built real-time web features using React and Next.js, delivering scalable user-friendly interfaces",
      "Collaborated with design and backend teams to ship product modules for landing site and web app",
      "Implemented responsive design and performance optimizations improving user engagement",
      "Contributed end-to-end from requirements to deployment in a fast-paced product environment"
    ]
  },
  {
    title: "MERN Stack Developer Trainee",
    company: "Levon Techno Solutions Pvt Ltd",
    period: "Dec 2024 – Jul 2025",
    location: "Bangalore",
    bullets: [
      "Developed modules for Known Connection and Super Ruchi using React, Node.js, Express, MySQL",
      "Strengthened debugging, API integration, and full-stack development in a production environment"
    ]
  },
  {
    title: "Frontend Developer",
    company: "InetFrame Technologies Pvt Ltd",
    period: "Dec 2021 – Apr 2024",
    location: "Bangalore",
    bullets: [
      "Led Timesheet Management project using React, Node.js & MySQL — improved team efficiency by 20%",
      "Built auth flows and reusable modules for Payer to Payer using React and JWT",
      "Designed 3 complex Angular UI components (dynamic forms, nav menus) for the HQM project",
      "Collaborated on React frontend + Node.js backend for Payer DB, ensuring seamless REST API flow",
      "Achieved 60% technical growth in MERN stack within 2 years"
    ]
  },
  {
    title: "Trainee Developer",
    company: "DCT Academy",
    period: "Jan 2021 – Dec 2021",
    location: "Bangalore",
    bullets: [
      "Learned JavaScript, React, and Node.js through hands-on training projects",
      "Built Billing App, Movie App, and PhonePe UI clone"
    ]
  }
]

const Experience = () => {
  return (
    <section id="experience" className="py-24 px-6 md:px-16 lg:px-24">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="flex items-center gap-3 text-foreground mb-8"
      >
        <div className="w-10 h-[1px] bg-foreground" />
        <span className="text-[0.65rem] sm:text-xs font-dm-sans uppercase tracking-[0.25em] font-medium">Career</span>
      </motion.div>

      <h2 className="font-syne text-3xl md:text-5xl font-extrabold text-foreground leading-tight mb-16">
        Work Experience
      </h2>

      <div className="max-w-4xl relative">
        <div className="absolute left-0 top-0 bottom-0 w-[1px] bg-gradient-to-b from-foreground/50 to-transparent" />

        <div className="space-y-16">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="relative pl-12"
            >
              <div className="absolute left-[-6px] top-1.5 w-3 h-3 bg-background border-2 border-foreground rounded-full z-10 group" />

              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                <div className="flex flex-col gap-1">
                  <h3 className="text-xl md:text-2xl font-syne font-bold text-foreground tracking-tight">{exp.title}</h3>
                  <div className="flex items-center gap-2 text-foreground text-sm">
                    <Briefcase size={14} />
                    <span className="font-medium text-foreground uppercase tracking-wider">{exp.company}</span>
                  </div>
                </div>
                <div className="flex flex-col md:items-end gap-1 text-[0.7rem] sm:text-xs text-muted font-medium">
                  <div className="flex items-center gap-1.5 uppercase tracking-[0.1em]">
                    <Calendar size={12} />
                    {exp.period}
                  </div>
                  <div className="flex items-center gap-1.5 uppercase tracking-[0.1em]">
                    <MapPin size={12} />
                    {exp.location}
                  </div>
                </div>
              </div>

              <ul className="space-y-3 font-light text-muted leading-relaxed">
                {exp.bullets.map((bullet, k) => (
                  <li key={k} className="relative pl-5 text-muted hover:text-foreground transition-colors duration-300">
                    <span className="absolute left-0 text-foreground font-bold">→</span>
                    {bullet}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience
