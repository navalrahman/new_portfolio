'use client'

import React from 'react'
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion'
import { cn } from '@/lib/utils'

const projects = [
  {
    num: "01",
    name: "Payer to Payer",
    desc: "Healthcare interoperability platform enabling secure payer-to-payer data exchange with authentication and role-based access modules.",
    stack: ["React", "Node.js", "JWT", "REST API"],
    class: "st-react"
  },
  {
    num: "02",
    name: "Timesheet Management",
    desc: "Full-stack task and time tracking system with real-time dashboards and role-based access. Improved project tracking efficiency by 20%.",
    stack: ["React", "Node.js", "MySQL"],
    class: "st-node"
  },
  {
    num: "03",
    name: "HQM — Health Quality Measures",
    desc: "Healthcare quality measurement platform with 3 reusable complex UI components including dynamic forms and navigation menus.",
    stack: ["Angular", "TypeScript"],
    class: "st-ang"
  },
  {
    num: "04",
    name: "Super Ruchi",
    desc: "Food-tech platform — contributed to core feature modules for a real-world production application using the full MERN stack.",
    stack: ["React", "Node.js", "MySQL"],
    class: "st-mongo"
  },
  {
    num: "05",
    name: "Known Connection",
    desc: "Social networking platform where I built key connection and discovery modules, sharpening full-stack collaboration skills.",
    stack: ["React", "Node.js", "Express"],
    class: "st-jwt"
  },
  {
    num: "06",
    name: "HeyBobo Web App",
    desc: "Real-time web application built with React and Next.js. Delivered scalable, performant interfaces for a product-driven startup environment.",
    stack: ["React", "Next.js", "TypeScript"],
    class: "st-next"
  }
]

const Projects = () => {
  return (
    <section id="projects" className="py-24 px-6 md:px-16 lg:px-24">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="flex items-center gap-3 text-foreground mb-8"
      >
        <div className="w-10 h-[1px] bg-foreground" />
        <span className="text-[0.65rem] sm:text-xs font-dm-sans uppercase tracking-[0.25em] font-medium">Built Work</span>
      </motion.div>

      <h2 className="font-syne text-3xl md:text-5xl font-extrabold text-foreground leading-tight mb-16">
        Notable Projects
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, index) => (
          <ProjectCard key={index} project={project} index={index} />
        ))}
      </div>
    </section>
  )
}

const ProjectCard = ({ project, index }: { project: any; index: number }) => {
  let mouseX = useMotionValue(0)
  let mouseY = useMotionValue(0)

  function onMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
    let { left, top } = currentTarget.getBoundingClientRect()
    mouseX.set(clientX - left)
    mouseY.set(clientY - top)
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onMouseMove={onMouseMove}
      className={cn(
        "group relative flex flex-col justify-between p-8 bg-card border border-border rounded-[20px] overflow-hidden hover:border-foreground/40 hover:-translate-y-2 transition-all duration-300 shadow-sm hover:shadow-xl dark:shadow-none",
      )}
    >
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-[20px] opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              400px circle at ${mouseX}px ${mouseY}px,
              rgba(var(--foreground), 0.05),
              transparent 80%
            )
          `,
        }}
      />

      <div className="relative z-10 flex flex-col gap-4">
        <h4 className="text-4xl font-syne font-extrabold text-foreground/5 group-hover:text-foreground/10 transition-colors duration-500">{project.num}</h4>
        <h3 className="text-xl font-syne font-bold text-foreground group-hover:opacity-80 transition-all duration-300">
          {project.name}
        </h3>
        <p className="text-sm font-light text-muted leading-relaxed">
          {project.desc}
        </p>

        <div className="flex flex-wrap gap-2 mt-2">
          {project.stack.map((tech: string) => (
            <span key={tech} className="text-[0.6rem] px-2.5 py-1 bg-surface border border-border rounded-full text-muted group-hover:text-foreground group-hover:border-foreground/30 transition-all font-medium">
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export default Projects
