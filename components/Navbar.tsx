'use client'

import React from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { ThemeToggle } from './ThemeToggle'

const Navbar = () => {
  return (
    <motion.nav 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-[100] flex justify-between items-center px-6 md:px-16 py-5 backdrop-blur-2xl bg-background/60 border-b border-border/10"
    >
      <Link href="/" className="font-syne font-extrabold text-lg tracking-tight text-foreground">
        NR.
      </Link>
      
      <div className="flex items-center gap-6 md:gap-10">
        <div className="hidden md:flex gap-10">
          {['About', 'Experience', 'Projects', 'Contact'].map((item) => (
            <Link 
              key={item} 
              href={`#${item.toLowerCase()}`}
              className="text-[0.7rem] sm:text-xs font-dm-sans font-medium uppercase tracking-[0.15em] text-muted hover:text-foreground transition-colors duration-300"
            >
              {item}
            </Link>
          ))}
        </div>
        <ThemeToggle />
      </div>
    </motion.nav>
  )
}

export default Navbar
