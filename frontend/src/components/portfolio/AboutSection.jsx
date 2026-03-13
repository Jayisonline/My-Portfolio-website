import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { MapPin, Mail, Code2, Zap, Layers, Globe } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import { Badge } from '../ui/badge';
import { Separator } from '../ui/separator';
import EditableText from './EditableText';

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } }
};

const fadeInUp = {
  hidden: { y: 40, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } }
};

export default function AboutSection() {
  const { profile, skills, isAdmin, updateProfile } = usePortfolio();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" ref={ref} className="relative py-28 lg:py-36 bg-[#0A0A0C]">
      {/* Section Divider Glow */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#CDFF50]/20 to-transparent" />

      <motion.div
        variants={stagger}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        className="max-w-7xl mx-auto px-6 lg:px-8"
      >
        {/* Section Header */}
        <motion.div variants={fadeInUp} className="mb-16">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-sm font-mono text-[#CDFF50] tracking-widest uppercase">01</span>
            <div className="w-12 h-px bg-[#CDFF50]/40" />
            <span className="text-sm font-mono text-[#71717A] tracking-widest uppercase">About Me</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-[#F5F5F7] font-space tracking-tight">
            Crafting code with
            <span className="text-[#CDFF50]"> purpose</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Left Column - Bio */}
          <motion.div variants={fadeInUp} className="lg:col-span-3 space-y-8">
            <EditableText
              value={profile.bio}
              onSave={(val) => updateProfile({ bio: val })}
              as="p"
              className="text-lg text-[#A1A1AA] leading-relaxed"
              editable={isAdmin}
              multiline
            />

            <div className="flex flex-wrap gap-4 text-sm text-[#71717A]">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#CDFF50]" />
                <EditableText
                  value={profile.location}
                  onSave={(val) => updateProfile({ location: val })}
                  editable={isAdmin}
                  className=""
                />
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#CDFF50]" />
                <EditableText
                  value={profile.email}
                  onSave={(val) => updateProfile({ email: val })}
                  editable={isAdmin}
                  className=""
                />
              </div>
            </div>

            <Separator className="bg-[#2A2A30]" />

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
              {profile.stats.map((stat, i) => (
                <motion.div
                  key={i}
                  variants={fadeInUp}
                  className="text-center sm:text-left"
                >
                  <div className="text-3xl lg:text-4xl font-bold text-[#F5F5F7] font-space mb-1">
                    {stat.value}
                  </div>
                  <div className="text-xs text-[#71717A] font-mono uppercase tracking-wider">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Column - Skills */}
          <motion.div variants={fadeInUp} className="lg:col-span-2">
            <div className="bg-[#0F0F11] border border-[#2A2A30]/60 rounded-2xl p-6 lg:p-8">
              <div className="flex items-center gap-2 mb-6">
                <Code2 className="w-5 h-5 text-[#CDFF50]" />
                <h3 className="text-lg font-semibold text-[#F5F5F7] font-space">Tech Stack</h3>
              </div>

              <div className="space-y-5">
                {skills.map((skill, i) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: 20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.3 + i * 0.08 }}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-[#A1A1AA] font-medium">{skill.name}</span>
                      <span className="text-xs font-mono text-[#71717A]">{skill.level}%</span>
                    </div>
                    <div className="h-1.5 bg-[#1A1A1F] rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-[#CDFF50] to-[#CDFF50]/60 rounded-full"
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${skill.level}%` } : {}}
                        transition={{ delay: 0.5 + i * 0.1, duration: 1, ease: [0.22, 1, 0.36, 1] }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>

              <Separator className="my-6 bg-[#2A2A30]" />

              <div className="flex flex-wrap gap-2">
                {[Zap, Layers, Globe].map((Icon, i) => (
                  <Badge key={i} className="bg-[#1A1A1F] text-[#A1A1AA] border-[#2A2A30] hover:border-[#CDFF50]/30 transition-colors">
                    <Icon className="w-3 h-3 mr-1.5 text-[#CDFF50]" />
                    {['Performance', 'Architecture', 'Scalability'][i]}
                  </Badge>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
