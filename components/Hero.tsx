'use client'

import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { ArrowDown, Mail } from 'lucide-react'
import { cn } from '@/lib/utils'

const phrases = [
  "MERN Stack Developer",
  "React & Next.js Specialist",
  "Full-Stack Engineer",
  "UI-driven Developer",
]

const Hero = () => {
  const [index, setIndex] = useState(0)
  const [displayText, setDisplayText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const handleType = () => {
      const currentPhrase = phrases[index]
      if (!isDeleting) {
        setDisplayText(currentPhrase.substring(0, displayText.length + 1))
        if (displayText.length === currentPhrase.length) {
          setTimeout(() => setIsDeleting(true), 2000)
        }
      } else {
        setDisplayText(currentPhrase.substring(0, displayText.length - 1))
        if (displayText.length === 0) {
          setIsDeleting(false)
          setIndex((prev) => (prev + 1) % phrases.length)
        }
      }
    }

    const timer = setTimeout(
      handleType,
      isDeleting ? 40 : 100
    )

    return () => clearTimeout(timer)
  }, [displayText, isDeleting, index])

  return (
    <div className="relative min-h-[100dvh] flex flex-col justify-center items-start px-6 md:px-16 lg:px-24 py-24 overflow-hidden">
      {/* Background Blobs */}
      <div className="absolute inset-0 -z-10 bg-background">
        <div className="absolute -top-[5%] -right-[5%] w-[45vw] h-[45vw] bg-foreground/5 rounded-full blur-[120px] animate-float opacity-30 dark:opacity-20" />
        <div className="absolute bottom-[10%] left-[10%] w-[35vw] h-[35vw] bg-foreground/5 rounded-full blur-[100px] animate-float opacity-20 dark:opacity-15" style={{ animationDelay: '3s' }} />
        <div className="absolute top-[30%] -left-[5%] w-[25vw] h-[25vw] bg-foreground/5 rounded-full blur-[80px] animate-float opacity-15 dark:opacity-10" style={{ animationDelay: '5s' }} />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="flex items-center gap-3 text-foreground mb-6"
      >
        <div className="w-10 h-[1px] bg-foreground" />
        <span className="text-[0.65rem] sm:text-xs font-dm-sans uppercase tracking-[0.25em] font-medium">Available for opportunities</span>
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.35 }}
        className="font-syne text-[clamp(2.5rem,10vw,7rem)] font-extrabold text-foreground leading-[0.9] tracking-tighter mb-4"
      >
        Naval <br />
        <span className="">
          Rahman
        </span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="text-lg md:text-xl text-muted font-light max-w-lg mb-10 h-[1.8em]"
      >
        {displayText}
        <span className="typewriter-cursor w-[2px] h-[1.2em] bg-foreground inline-block align-middle ml-1" />
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.65 }}
        className="flex flex-wrap gap-4 items-center"
      >
        <Link
          href="#experience"
          className="group flex items-center gap-2 px-8 py-4 bg-foreground text-background font-medium text-sm rounded-lg hover:shadow-[0_0_30px_rgba(0,0,0,0.2)] dark:hover:shadow-[0_0_30px_rgba(255,255,255,0.1)] transition-all duration-300 active:scale-95 shadow-md"
        >
          View My Work
          <ArrowDown size={16} className="group-hover:translate-y-1 transition-transform" />
        </Link>
        <Link
          href="#contact"
          className="flex items-center gap-2 px-8 py-4 bg-surface border border-border text-foreground font-medium text-sm rounded-lg hover:bg-background hover:border-foreground/40 transition-all duration-300 active:scale-95 shadow-sm"
        >
          Get in Touch
          <Mail size={16} />
        </Link>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
        className="mt-16 md:mt-24 grid grid-cols-2 md:flex gap-8 md:gap-16"
      >
        <StatItem number={4} label="Years Experience" />
        <StatItem number={10} label="Projects Shipped" />
        <StatItem number={15} label="Technologies" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[0.6rem] uppercase tracking-[0.2em] text-muted font-medium">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-foreground to-transparent" />
      </motion.div>
    </div>
  )
}

const StatItem = ({ number, label }: { number: number; label: string }) => {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let start = 0
    const end = number
    if (start === end) return

    const duration = 2000
    const incrementTime = duration / end

    const timer = setInterval(() => {
      start += 1
      setCount(start)
      if (start === end) clearInterval(timer)
    }, incrementTime)

    return () => clearInterval(timer)
  }, [number])

  return (
    <div className="flex flex-col gap-1">
      <h3 className="text-3xl md:text-5xl font-syne font-extrabold text-foreground">
        {count}+
      </h3>
      <p className="text-[0.6rem] uppercase tracking-widest text-muted font-medium">{label}</p>
    </div>
  )
}

export default Hero
