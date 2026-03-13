import React, { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, Plus, Trash2, ArrowUpRight } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '../ui/dialog';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Label } from '../ui/label';

const categories = ['All', 'Full Stack', 'Frontend', 'Backend', 'AI/ML', 'DevOps'];

export default function ProjectsSection() {
  const { projects, isAdmin, addProject, deleteProject, updateProject } = usePortfolio();
  const [activeFilter, setActiveFilter] = useState('All');
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [newProject, setNewProject] = useState({ title: '', description: '', tags: '', category: 'Full Stack', link: '#', github: '#', year: '2025' });
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  const filtered = activeFilter === 'All' ? projects : projects.filter(p => p.category === activeFilter);

  const handleAdd = () => {
    addProject({ ...newProject, tags: newProject.tags.split(',').map(t => t.trim()), featured: false });
    setNewProject({ title: '', description: '', tags: '', category: 'Full Stack', link: '#', github: '#', year: '2025' });
    setShowAddDialog(false);
  };

  return (
    <section id="projects" ref={ref} className="relative py-28 lg:py-36 bg-[#050505]">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#2A2A30] to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-14"
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="text-sm font-mono text-[#CDFF50] tracking-widest uppercase">02</span>
            <div className="w-12 h-px bg-[#CDFF50]/40" />
            <span className="text-sm font-mono text-[#71717A] tracking-widest uppercase">Selected Work</span>
          </div>
          <div className="flex items-end justify-between">
            <h2 className="text-4xl lg:text-5xl font-bold text-[#F5F5F7] font-space tracking-tight">
              Projects that
              <span className="text-[#CDFF50]"> matter</span>
            </h2>
            {isAdmin && (
              <Button
                onClick={() => setShowAddDialog(true)}
                className="bg-[#CDFF50] text-[#050505] hover:bg-[#d8ff6b]"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Project
              </Button>
            )}
          </div>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="flex flex-wrap gap-2 mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 ${
                activeFilter === cat
                  ? 'bg-[#CDFF50] text-[#050505]'
                  : 'bg-[#0F0F11] text-[#71717A] hover:text-[#F5F5F7] border border-[#2A2A30] hover:border-[#CDFF50]/30'
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                <div className="group relative bg-[#0F0F11] border border-[#2A2A30]/60 rounded-2xl p-6 lg:p-8 hover:border-[#CDFF50]/30 transition-all duration-500 h-full">
                  {/* Year Badge */}
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-xs font-mono text-[#71717A] bg-[#1A1A1F] px-3 py-1 rounded-full">
                      {project.year}
                    </span>
                    <div className="flex items-center gap-2">
                      {project.featured && (
                        <Badge className="bg-[#CDFF50]/10 text-[#CDFF50] border-[#CDFF50]/20 text-xs">
                          Featured
                        </Badge>
                      )}
                      {isAdmin && (
                        <button
                          onClick={() => deleteProject(project.id)}
                          className="p-1.5 text-[#71717A] hover:text-red-400 hover:bg-red-400/10 rounded-md transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl lg:text-2xl font-bold text-[#F5F5F7] mb-3 font-space group-hover:text-[#CDFF50] transition-colors duration-300">
                    {project.title}
                    <ArrowUpRight className="inline-block w-5 h-5 ml-2 opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-y-1 group-hover:translate-y-0" />
                  </h3>

                  {/* Description */}
                  <p className="text-[#71717A] text-sm leading-relaxed mb-6">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2.5 py-1 bg-[#1A1A1F] text-[#A1A1AA] rounded-md border border-[#2A2A30]/40"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex items-center gap-4">
                    <a
                      href={project.link}
                      className="flex items-center gap-1.5 text-sm text-[#71717A] hover:text-[#CDFF50] transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Live Demo
                    </a>
                    <a
                      href={project.github}
                      className="flex items-center gap-1.5 text-sm text-[#71717A] hover:text-[#F5F5F7] transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      Source
                    </a>
                  </div>

                  {/* Hover Glow Effect */}
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#CDFF50]/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Add Project Dialog */}
      <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
        <DialogContent className="bg-[#0F0F11] border-[#2A2A30] text-[#F5F5F7]">
          <DialogHeader>
            <DialogTitle className="font-space">Add New Project</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label className="text-[#A1A1AA]">Title</Label>
              <Input
                value={newProject.title}
                onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
                className="bg-[#1A1A1F] border-[#2A2A30] text-[#F5F5F7] mt-1"
                placeholder="Project name"
              />
            </div>
            <div>
              <Label className="text-[#A1A1AA]">Description</Label>
              <Textarea
                value={newProject.description}
                onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
                className="bg-[#1A1A1F] border-[#2A2A30] text-[#F5F5F7] mt-1"
                placeholder="Brief description"
                rows={3}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-[#A1A1AA]">Tags (comma separated)</Label>
                <Input
                  value={newProject.tags}
                  onChange={(e) => setNewProject({ ...newProject, tags: e.target.value })}
                  className="bg-[#1A1A1F] border-[#2A2A30] text-[#F5F5F7] mt-1"
                  placeholder="React, Node.js"
                />
              </div>
              <div>
                <Label className="text-[#A1A1AA]">Category</Label>
                <Input
                  value={newProject.category}
                  onChange={(e) => setNewProject({ ...newProject, category: e.target.value })}
                  className="bg-[#1A1A1F] border-[#2A2A30] text-[#F5F5F7] mt-1"
                  placeholder="Full Stack"
                />
              </div>
            </div>
            <div>
              <Label className="text-[#A1A1AA]">Year</Label>
              <Input
                value={newProject.year}
                onChange={(e) => setNewProject({ ...newProject, year: e.target.value })}
                className="bg-[#1A1A1F] border-[#2A2A30] text-[#F5F5F7] mt-1"
                placeholder="2025"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setShowAddDialog(false)} className="text-[#71717A]">
              Cancel
            </Button>
            <Button onClick={handleAdd} className="bg-[#CDFF50] text-[#050505] hover:bg-[#d8ff6b]">
              Add Project
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  );
}
