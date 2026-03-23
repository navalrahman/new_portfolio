'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Mail, Linkedin, Github, Download } from 'lucide-react'
import Link from 'next/link'

const Contact = () => {
  return (
    <section id="contact" className="py-24 px-6 md:px-16 lg:px-24">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="flex items-center gap-3 text-foreground mb-8"
      >
        <div className="w-10 h-[1px] bg-foreground" />
        <span className="text-[0.65rem] sm:text-xs font-dm-sans uppercase tracking-[0.25em] font-medium">Let's Talk</span>
      </motion.div>

      <div className="relative p-12 md:p-20 text-center bg-card border border-border rounded-[32px] overflow-hidden group shadow-lg hover:shadow-2xl transition-all duration-500">
        {/* Glow behind */}
        <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-foreground/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="absolute -inset-px rounded-[32px] bg-gradient-to-t from-foreground/5 to-transparent pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        <motion.h2
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-syne text-4xl md:text-6xl font-extrabold text-foreground leading-tight mb-6"
        >
          Open to new <br />
          <span className="">
            opportunities
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-xl text-muted font-light max-w-2xl mx-auto mb-12"
        >
          Whether you have a role in mind, a project to discuss, <br className="hidden md:block" />
          or just want to connect — my inbox is open.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="flex flex-wrap justify-center gap-4"
        >
          <ContactLink
            href="mailto:navalrahmankavate@gmail.com"
            label="Email Me"
            icon={<Mail size={18} />}
          />
          <ContactLink
            href="https://linkedin.com/in/navalrahman"
            label="LinkedIn"
            icon={<Linkedin size={18} />}
          />
          <ContactLink
            href="https://github.com/navalrahman"
            label="GitHub"
            icon={<Github size={18} />}
          />
          {/* <Link 
            href="/NavalRahman_Resume_ATS.docx"
            className="flex items-center gap-2.5 px-8 py-4 bg-foreground text-background font-medium text-sm rounded-lg hover:shadow-[0_0_20px_rgba(0,0,0,0.2)] dark:hover:shadow-[0_0_20px_rgba(255,255,255,0.1)] transition-all duration-300 hover:scale-105 active:scale-95 shadow-md"
          >
            <Download size={18} />
            Download CV
          </Link> */}
        </motion.div>
      </div>
    </section>
  )
}

const ContactLink = ({ href, label, icon }: { href: string; label: string; icon: React.ReactNode }) => (
  <Link
    href={href}
    target="_blank"
    className="flex items-center gap-2.5 px-8 py-4 bg-surface border border-border text-foreground font-medium text-sm rounded-lg hover:bg-background hover:border-foreground/40 transition-all duration-300 active:scale-95 shadow-sm"
  >
    {icon}
    {label}
  </Link>
)

export default Contact
