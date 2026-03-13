import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, Github, Linkedin, Twitter, ExternalLink } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import EditableText from './EditableText';

const letterVariants = {
  hidden: { y: 100, opacity: 0, rotateX: -80 },
  visible: (i) => ({
    y: 0, opacity: 1, rotateX: 0,
    transition: { delay: 0.5 + i * 0.04, duration: 0.8, ease: [0.22, 1, 0.36, 1] }
  })
};

const fadeUp = {
  hidden: { y: 40, opacity: 0 },
  visible: (delay = 0) => ({
    y: 0, opacity: 1,
    transition: { delay, duration: 0.8, ease: [0.22, 1, 0.36, 1] }
  })
};

export default function HeroSection() {
  const { profile, isAdmin, updateProfile } = usePortfolio();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const nameChars = profile.name.split('');

  return (
    <section ref={ref} className="relative min-h-screen flex items-center overflow-hidden bg-[#050505]">
      {/* Ambient Background */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          style={{ y }}
          className="absolute -top-1/2 -right-1/4 w-[800px] h-[800px] rounded-full bg-[#CDFF50]/[0.03] blur-[150px]"
        />
        <motion.div
          style={{ y }}
          className="absolute -bottom-1/4 -left-1/4 w-[600px] h-[600px] rounded-full bg-[#CDFF50]/[0.02] blur-[120px]"
        />
        {/* Grid Pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'linear-gradient(#F5F5F7 1px, transparent 1px), linear-gradient(90deg, #F5F5F7 1px, transparent 1px)',
            backgroundSize: '60px 60px'
          }}
        />
      </div>

      <motion.div style={{ opacity }} className="relative max-w-7xl mx-auto px-6 lg:px-8 w-full pt-32 pb-20">
        {/* Status Line */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="flex items-center gap-3 mb-10"
        >
          <div className="w-2 h-2 rounded-full bg-[#CDFF50] animate-pulse" />
          <span className="text-sm text-[#71717A] font-mono tracking-wide">Available for new opportunities</span>
        </motion.div>

        {/* Main Name */}
        <div className="mb-6 overflow-hidden">
          {isAdmin ? (
            <EditableText
              value={profile.name}
              onSave={(val) => updateProfile({ name: val })}
              className="text-5xl sm:text-7xl lg:text-[8rem] font-bold text-[#F5F5F7] leading-[0.9] tracking-tighter font-space"
            />
          ) : (
            <h1 className="text-5xl sm:text-7xl lg:text-[8rem] font-bold text-[#F5F5F7] leading-[0.9] tracking-tighter font-space" style={{ perspective: '1000px' }}>
              {nameChars.map((char, i) => (
                <motion.span
                  key={i}
                  custom={i}
                  variants={letterVariants}
                  initial="hidden"
                  animate="visible"
                  className="inline-block"
                  style={{ transformOrigin: 'bottom' }}
                >
                  {char === ' ' ? '\u00A0' : char}
                </motion.span>
              ))}
            </h1>
          )}
        </div>

        {/* Title */}
        <motion.div
          variants={fadeUp}
          custom={1.2}
          initial="hidden"
          animate="visible"
          className="mb-8"
        >
          <EditableText
            value={profile.title}
            onSave={(val) => updateProfile({ title: val })}
            as="h2"
            className="text-xl sm:text-2xl lg:text-3xl text-[#CDFF50] font-medium font-space tracking-tight"
            editable={isAdmin}
          />
        </motion.div>

        {/* Tagline */}
        <motion.div
          variants={fadeUp}
          custom={1.4}
          initial="hidden"
          animate="visible"
          className="max-w-2xl mb-12"
        >
          <EditableText
            value={profile.tagline}
            onSave={(val) => updateProfile({ tagline: val })}
            as="p"
            className="text-lg sm:text-xl text-[#71717A] leading-relaxed"
            editable={isAdmin}
          />
        </motion.div>

        {/* CTA + Social */}
        <motion.div
          variants={fadeUp}
          custom={1.6}
          initial="hidden"
          animate="visible"
          className="flex flex-wrap items-center gap-5"
        >
          <motion.a
            href="#projects"
            onClick={(e) => { e.preventDefault(); document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' }); }}
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#CDFF50] text-[#050505] font-semibold rounded-lg text-sm hover:bg-[#d8ff6b] transition-colors duration-200"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
          >
            View My Work
            <ExternalLink className="w-4 h-4" />
          </motion.a>

          <div className="flex items-center gap-1">
            {[
              { icon: Github, href: profile.socialLinks.github },
              { icon: Linkedin, href: profile.socialLinks.linkedin },
              { icon: Twitter, href: profile.socialLinks.twitter }
            ].map(({ icon: Icon, href }, i) => (
              <motion.a
                key={i}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 text-[#71717A] hover:text-[#F5F5F7] hover:bg-[#1A1A1F] rounded-lg transition-colors duration-200"
                whileHover={{ y: -2 }}
              >
                <Icon className="w-5 h-5" />
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
            className="flex flex-col items-center gap-2 text-[#71717A]"
          >
            <span className="text-xs font-mono tracking-widest uppercase">Scroll</span>
            <ArrowDown className="w-4 h-4" />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
