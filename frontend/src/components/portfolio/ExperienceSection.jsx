import React, { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Briefcase, Plus, Trash2, ChevronRight } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '../ui/dialog';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Label } from '../ui/label';

export default function ExperienceSection() {
  const { experience, isAdmin, addExperience, deleteExperience } = usePortfolio();
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [newExp, setNewExp] = useState({ company: '', role: '', period: '', description: '', technologies: '' });
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  const handleAdd = () => {
    addExperience({ ...newExp, technologies: newExp.technologies.split(',').map(t => t.trim()) });
    setNewExp({ company: '', role: '', period: '', description: '', technologies: '' });
    setShowAddDialog(false);
  };

  return (
    <section id="experience" ref={ref} className="relative py-28 lg:py-36 bg-[#0A0A0C]">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#CDFF50]/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="text-sm font-mono text-[#CDFF50] tracking-widest uppercase">03</span>
            <div className="w-12 h-px bg-[#CDFF50]/40" />
            <span className="text-sm font-mono text-[#71717A] tracking-widest uppercase">Career Path</span>
          </div>
          <div className="flex items-end justify-between">
            <h2 className="text-4xl lg:text-5xl font-bold text-[#F5F5F7] font-space tracking-tight">
              Where I've
              <span className="text-[#CDFF50]"> worked</span>
            </h2>
            {isAdmin && (
              <Button onClick={() => setShowAddDialog(true)} className="bg-[#CDFF50] text-[#050505] hover:bg-[#d8ff6b]">
                <Plus className="w-4 h-4 mr-2" />
                Add Role
              </Button>
            )}
          </div>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-0 lg:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-[#CDFF50]/40 via-[#2A2A30] to-transparent" />

          <div className="space-y-4">
            {experience.map((exp, i) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.2 + i * 0.15, duration: 0.6 }}
                className="relative pl-8 lg:pl-20"
              >
                {/* Timeline Dot */}
                <div className="absolute left-0 lg:left-8 top-8 -translate-x-1/2">
                  <div className="w-3 h-3 rounded-full bg-[#CDFF50] ring-4 ring-[#0A0A0C]" />
                </div>

                <div className="group bg-[#0F0F11] border border-[#2A2A30]/60 rounded-2xl p-6 lg:p-8 hover:border-[#CDFF50]/20 transition-all duration-500">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <Briefcase className="w-4 h-4 text-[#CDFF50]" />
                        <h3 className="text-xl font-bold text-[#F5F5F7] font-space">{exp.company}</h3>
                        {isAdmin && (
                          <button
                            onClick={() => deleteExperience(exp.id)}
                            className="p-1 text-[#71717A] hover:text-red-400 rounded-md transition-colors ml-2"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                      <p className="text-[#CDFF50] text-sm font-medium">{exp.role}</p>
                    </div>
                    <span className="text-xs font-mono text-[#71717A] bg-[#1A1A1F] px-3 py-1.5 rounded-full whitespace-nowrap">
                      {exp.period}
                    </span>
                  </div>

                  <p className="text-[#71717A] text-sm leading-relaxed mb-5">
                    {exp.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech) => (
                      <Badge
                        key={tech}
                        className="bg-[#1A1A1F] text-[#A1A1AA] border-[#2A2A30]/60 text-xs"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Add Experience Dialog */}
      <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
        <DialogContent className="bg-[#0F0F11] border-[#2A2A30] text-[#F5F5F7]">
          <DialogHeader>
            <DialogTitle className="font-space">Add Work Experience</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-[#A1A1AA]">Company</Label>
                <Input
                  value={newExp.company}
                  onChange={(e) => setNewExp({ ...newExp, company: e.target.value })}
                  className="bg-[#1A1A1F] border-[#2A2A30] text-[#F5F5F7] mt-1"
                />
              </div>
              <div>
                <Label className="text-[#A1A1AA]">Role</Label>
                <Input
                  value={newExp.role}
                  onChange={(e) => setNewExp({ ...newExp, role: e.target.value })}
                  className="bg-[#1A1A1F] border-[#2A2A30] text-[#F5F5F7] mt-1"
                />
              </div>
            </div>
            <div>
              <Label className="text-[#A1A1AA]">Period</Label>
              <Input
                value={newExp.period}
                onChange={(e) => setNewExp({ ...newExp, period: e.target.value })}
                className="bg-[#1A1A1F] border-[#2A2A30] text-[#F5F5F7] mt-1"
                placeholder="2022 — Present"
              />
            </div>
            <div>
              <Label className="text-[#A1A1AA]">Description</Label>
              <Textarea
                value={newExp.description}
                onChange={(e) => setNewExp({ ...newExp, description: e.target.value })}
                className="bg-[#1A1A1F] border-[#2A2A30] text-[#F5F5F7] mt-1"
                rows={3}
              />
            </div>
            <div>
              <Label className="text-[#A1A1AA]">Technologies (comma separated)</Label>
              <Input
                value={newExp.technologies}
                onChange={(e) => setNewExp({ ...newExp, technologies: e.target.value })}
                className="bg-[#1A1A1F] border-[#2A2A30] text-[#F5F5F7] mt-1"
                placeholder="React, Node.js, AWS"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setShowAddDialog(false)} className="text-[#71717A]">
              Cancel
            </Button>
            <Button onClick={handleAdd} className="bg-[#CDFF50] text-[#050505] hover:bg-[#d8ff6b]">
              Add Experience
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  );
}
