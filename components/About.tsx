'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Brain, Database, Layout, Terminal } from 'lucide-react'

const About = () => {
  return (
    <section id="about" className="py-24 px-6 md:px-16 lg:px-24">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="flex items-center gap-3 text-foreground mb-8"
      >
        <div className="w-10 h-[1px] bg-foreground" />
        <span className="text-[0.65rem] sm:text-xs font-dm-sans uppercase tracking-[0.25em] font-medium">Who I Am</span>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-16 items-start">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h2 className="font-syne text-3xl md:text-5xl font-extrabold text-foreground leading-tight mb-8">
            Crafting digital <br />
            <span>
              experiences with code
            </span>
          </h2>
          <div className="space-y-6 text-muted font-light leading-relaxed">
            <p>
              I'm a <strong className="text-foreground font-medium underline decoration-foreground/30 decoration-2 underline-offset-4">MERN Stack Developer</strong> with 4+ years of experience building scalable web applications. My work spans full-stack development — from pixel-perfect React interfaces to robust Node.js backends.
            </p>
            <p>
              I've worked across healthcare tech, food-tech, and social platforms, leading frontend teams and delivering features that users actually love using.
            </p>
            <p>
              Based in <strong className="text-foreground font-medium">Bangalore, Karnataka</strong>. Studied Computer Application at Safi Institute, Calicut University. Always learning, always shipping.
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <SkillCard
            icon={<Layout size={20} />}
            title="Frontend"
            skills={['React.js', 'Next.js', 'Angular', 'TypeScript', 'HTML5', 'Bootstrap']}
            delay={0.3}
          />
          <SkillCard
            icon={<Terminal size={20} />}
            title="Backend"
            skills={['Node.js', 'Express.js', 'REST APIs', 'JWT']}
            delay={0.4}
          />
          <SkillCard
            icon={<Database size={20} />}
            title="Databases"
            skills={['MongoDB', 'MySQL']}
            delay={0.5}
          />
          <SkillCard
            icon={<Brain size={20} />}
            title="Tools"
            skills={['Git', 'GitHub', 'Postman', 'VS Code']}
            delay={0.6}
          />
        </div>
      </div>
    </section>
  )
}

const SkillCard = ({ icon, title, skills, delay }: { icon: React.ReactNode; title: string, skills: string[], delay: number }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.95 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
    className="group bg-card border border-border rounded-xl p-6 hover:border-accent/40 hover:-translate-y-1 transition-all duration-300 relative overflow-hidden shadow-sm hover:shadow-md"
  >
    <div className="absolute inset-0 bg-foreground/5 opacity-0 group-hover:opacity-100 transition-opacity" />
    <div className="flex flex-col gap-3">
      <div className="text-foreground">{icon}</div>
      <h3 className="text-[0.6rem] uppercase tracking-widest text-foreground font-bold">{title}</h3>
      <div className="flex flex-wrap gap-2">
        {skills.map(skill => (
          <span key={skill} className="text-[0.65rem] px-2 py-1 bg-surface border border-border rounded-md text-muted group-hover:text-foreground group-hover:border-foreground/30 transition-colors">
            {skill}
          </span>
        ))}
      </div>
    </div>
  </motion.div>
)

export default About
