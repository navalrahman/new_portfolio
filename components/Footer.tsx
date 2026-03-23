'use client'

import React from 'react'

const Footer = () => {
  return (
    <footer className="py-12 px-6 md:px-16 border-t border-border bg-background text-center">
      <p className="text-muted text-[0.7rem] sm:text-xs font-dm-sans uppercase tracking-[0.2em] font-medium transition-colors hover:text-foreground">
        Designed & built with <span className="text-accent">♥</span> &nbsp;·&nbsp; Naval Rahman &nbsp;·&nbsp; Malappuram, Kerala
      </p>
      <p className="mt-4 text-[0.6rem] text-muted opacity-50 font-dm-sans uppercase tracking-[0.1em]">
        © {new Date().getFullYear()} all rights reserved
      </p>
    </footer>
  )
}

export default Footer
