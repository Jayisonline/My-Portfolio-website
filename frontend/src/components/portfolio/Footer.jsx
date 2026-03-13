import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FileText, ArrowUpRight, Github, Linkedin, Twitter, Mail, Heart, Terminal } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import { Separator } from '../ui/separator';

export default function Footer() {
  const { profile } = usePortfolio();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <>
      {/* Resume CTA Section */}
      <section className="relative py-24 lg:py-32 bg-[#0A0A0C]">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#CDFF50]/20 to-transparent" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="max-w-4xl mx-auto px-6 lg:px-8 text-center"
          ref={ref}
        >
          <div className="bg-[#0F0F11] border border-[#2A2A30]/60 rounded-3xl p-10 lg:p-16 relative overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute -top-20 -right-20 w-60 h-60 rounded-full bg-[#CDFF50]/[0.03] blur-[80px]" />
            <div className="absolute -bottom-20 -left-20 w-40 h-40 rounded-full bg-[#CDFF50]/[0.02] blur-[60px]" />

            <div className="relative">
              <FileText className="w-10 h-10 text-[#CDFF50] mx-auto mb-6" />
              <h2 className="text-3xl lg:text-4xl font-bold text-[#F5F5F7] font-space mb-4">
                Want the full picture?
              </h2>
              <p className="text-[#71717A] text-lg mb-8 max-w-lg mx-auto">
                Download my resume for a complete overview of my skills, experience, and achievements.
              </p>
              <motion.a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 bg-[#CDFF50] text-[#050505] font-semibold rounded-lg text-sm hover:bg-[#d8ff6b] transition-colors duration-200"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
              >
                <FileText className="w-4 h-4" />
                View Resume
                <ArrowUpRight className="w-4 h-4" />
              </motion.a>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Contact + Footer */}
      <footer id="contact" className="relative py-20 lg:py-24 bg-[#050505]">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#2A2A30] to-transparent" />

        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {/* Contact Section */}
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl lg:text-6xl font-bold text-[#F5F5F7] font-space tracking-tight mb-6">
                Let's build something
                <span className="text-[#CDFF50]"> together</span>
              </h2>
              <p className="text-[#71717A] text-lg mb-8 max-w-xl mx-auto">
                I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
              </p>
              <motion.a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 px-8 py-4 border-2 border-[#CDFF50] text-[#CDFF50] font-semibold rounded-lg text-sm hover:bg-[#CDFF50] hover:text-[#050505] transition-all duration-300"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
              >
                <Mail className="w-4 h-4" />
                {profile.email}
              </motion.a>
            </motion.div>
          </div>

          <Separator className="bg-[#2A2A30] mb-10" />

          {/* Footer Bottom */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-[#CDFF50] flex items-center justify-center">
                <Terminal className="w-3.5 h-3.5 text-[#050505]" />
              </div>
              <span className="text-[#F5F5F7] font-semibold font-space">
                AM<span className="text-[#CDFF50]">.</span>
              </span>
            </div>

            <div className="flex items-center gap-4">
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
                  className="p-2.5 text-[#71717A] hover:text-[#CDFF50] transition-colors duration-200"
                  whileHover={{ y: -2 }}
                >
                  <Icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>

            <p className="text-xs text-[#71717A] flex items-center gap-1">
              Built with <Heart className="w-3 h-3 text-[#CDFF50]" /> by {profile.name}
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
