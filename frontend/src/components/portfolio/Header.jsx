import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Shield, ShieldOff, Terminal } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import { mockNavLinks } from '../../data/mockData';
import { Button } from '../ui/button';

export default function Header() {
  const { isAdmin, toggleAdmin } = usePortfolio();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (href) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
          isScrolled
            ? 'bg-[#050505]/80 backdrop-blur-xl border-b border-[#2A2A30]/50'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <motion.a
              href="#"
              className="flex items-center gap-2 group"
              whileHover={{ scale: 1.02 }}
            >
              <div className="w-8 h-8 rounded-lg bg-[#CDFF50] flex items-center justify-center">
                <Terminal className="w-4 h-4 text-[#050505]" />
              </div>
              <span className="text-[#F5F5F7] font-semibold text-lg tracking-tight font-space">
                AM<span className="text-[#CDFF50]">.</span>
              </span>
            </motion.a>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {mockNavLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollTo(link.href)}
                  className="px-4 py-2 text-sm text-[#71717A] hover:text-[#F5F5F7] transition-colors duration-200 rounded-lg hover:bg-[#1A1A1F]/50 font-medium"
                >
                  {link.label}
                </button>
              ))}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleAdmin}
                className={`hidden lg:flex items-center gap-2 text-xs font-mono transition-colors duration-200 ${
                  isAdmin
                    ? 'text-[#CDFF50] bg-[#CDFF50]/10 hover:bg-[#CDFF50]/20'
                    : 'text-[#71717A] hover:text-[#F5F5F7] hover:bg-[#1A1A1F]/50'
                }`}
              >
                {isAdmin ? <ShieldOff className="w-3.5 h-3.5" /> : <Shield className="w-3.5 h-3.5" />}
                {isAdmin ? 'Exit Admin' : 'Admin'}
              </Button>

              <motion.a
                href="#contact"
                onClick={(e) => { e.preventDefault(); scrollTo('#contact'); }}
                className="hidden lg:inline-flex px-5 py-2.5 bg-[#CDFF50] text-[#050505] text-sm font-semibold rounded-lg hover:bg-[#d8ff6b] transition-colors duration-200"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
              >
                Get in Touch
              </motion.a>

              {/* Mobile Toggle */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden p-2 text-[#F5F5F7] hover:bg-[#1A1A1F] rounded-lg transition-colors"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-[#050505]/95 backdrop-blur-xl pt-20 lg:hidden"
          >
            <nav className="flex flex-col items-center gap-2 px-6 py-8">
              {mockNavLinks.map((link, i) => (
                <motion.button
                  key={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  onClick={() => scrollTo(link.href)}
                  className="w-full text-center py-4 text-xl text-[#F5F5F7] font-medium hover:text-[#CDFF50] transition-colors"
                >
                  {link.label}
                </motion.button>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mt-4 flex gap-3"
              >
                <Button
                  variant="ghost"
                  onClick={() => { toggleAdmin(); setMobileOpen(false); }}
                  className={isAdmin ? 'text-[#CDFF50]' : 'text-[#71717A]'}
                >
                  {isAdmin ? <ShieldOff className="w-4 h-4 mr-2" /> : <Shield className="w-4 h-4 mr-2" />}
                  {isAdmin ? 'Exit Admin' : 'Admin'}
                </Button>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
