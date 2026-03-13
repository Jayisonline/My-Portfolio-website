import React, { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { BookOpen, ArrowUpRight, Clock, Plus, Trash2 } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '../ui/dialog';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Label } from '../ui/label';

export default function ArticlesSection() {
  const { articles, isAdmin, addArticle, deleteArticle } = usePortfolio();
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [newArticle, setNewArticle] = useState({ title: '', excerpt: '', date: '', readTime: '', tags: '', link: '#' });
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  const handleAdd = () => {
    addArticle({ ...newArticle, tags: newArticle.tags.split(',').map(t => t.trim()) });
    setNewArticle({ title: '', excerpt: '', date: '', readTime: '', tags: '', link: '#' });
    setShowAddDialog(false);
  };

  return (
    <section id="articles" ref={ref} className="relative py-28 lg:py-36 bg-[#050505]">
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
            <span className="text-sm font-mono text-[#CDFF50] tracking-widest uppercase">04</span>
            <div className="w-12 h-px bg-[#CDFF50]/40" />
            <span className="text-sm font-mono text-[#71717A] tracking-widest uppercase">Writing</span>
          </div>
          <div className="flex items-end justify-between">
            <h2 className="text-4xl lg:text-5xl font-bold text-[#F5F5F7] font-space tracking-tight">
              Thoughts &
              <span className="text-[#CDFF50]"> insights</span>
            </h2>
            {isAdmin && (
              <Button onClick={() => setShowAddDialog(true)} className="bg-[#CDFF50] text-[#050505] hover:bg-[#d8ff6b]">
                <Plus className="w-4 h-4 mr-2" />
                Add Article
              </Button>
            )}
          </div>
        </motion.div>

        {/* Articles Grid */}
        <div className="grid lg:grid-cols-2 gap-6">
          {articles.map((article, i) => (
            <motion.a
              key={article.id}
              href={article.link}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.15 + i * 0.1, duration: 0.6 }}
              className="group block"
            >
              <div className="relative bg-[#0F0F11] border border-[#2A2A30]/60 rounded-2xl p-6 lg:p-8 hover:border-[#CDFF50]/20 transition-all duration-500 h-full">
                {/* Top Bar */}
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-3">
                    <BookOpen className="w-4 h-4 text-[#CDFF50]" />
                    <span className="text-xs font-mono text-[#71717A]">{article.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1 text-xs text-[#71717A]">
                      <Clock className="w-3 h-3" />
                      {article.readTime}
                    </div>
                    {isAdmin && (
                      <button
                        onClick={(e) => { e.preventDefault(); deleteArticle(article.id); }}
                        className="p-1 text-[#71717A] hover:text-red-400 rounded-md transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-lg lg:text-xl font-bold text-[#F5F5F7] mb-3 font-space group-hover:text-[#CDFF50] transition-colors duration-300">
                  {article.title}
                  <ArrowUpRight className="inline-block w-4 h-4 ml-2 opacity-0 group-hover:opacity-100 transition-all duration-300" />
                </h3>

                {/* Excerpt */}
                <p className="text-[#71717A] text-sm leading-relaxed mb-5">
                  {article.excerpt}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {article.tags.map((tag) => (
                    <Badge
                      key={tag}
                      className="bg-[#1A1A1F] text-[#A1A1AA] border-[#2A2A30]/40 text-xs"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>

                {/* Hover Glow */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#CDFF50]/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>

      {/* Add Article Dialog */}
      <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
        <DialogContent className="bg-[#0F0F11] border-[#2A2A30] text-[#F5F5F7]">
          <DialogHeader>
            <DialogTitle className="font-space">Add New Article</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label className="text-[#A1A1AA]">Title</Label>
              <Input
                value={newArticle.title}
                onChange={(e) => setNewArticle({ ...newArticle, title: e.target.value })}
                className="bg-[#1A1A1F] border-[#2A2A30] text-[#F5F5F7] mt-1"
              />
            </div>
            <div>
              <Label className="text-[#A1A1AA]">Excerpt</Label>
              <Textarea
                value={newArticle.excerpt}
                onChange={(e) => setNewArticle({ ...newArticle, excerpt: e.target.value })}
                className="bg-[#1A1A1F] border-[#2A2A30] text-[#F5F5F7] mt-1"
                rows={3}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-[#A1A1AA]">Date</Label>
                <Input
                  value={newArticle.date}
                  onChange={(e) => setNewArticle({ ...newArticle, date: e.target.value })}
                  className="bg-[#1A1A1F] border-[#2A2A30] text-[#F5F5F7] mt-1"
                  placeholder="July 2025"
                />
              </div>
              <div>
                <Label className="text-[#A1A1AA]">Read Time</Label>
                <Input
                  value={newArticle.readTime}
                  onChange={(e) => setNewArticle({ ...newArticle, readTime: e.target.value })}
                  className="bg-[#1A1A1F] border-[#2A2A30] text-[#F5F5F7] mt-1"
                  placeholder="8 min read"
                />
              </div>
            </div>
            <div>
              <Label className="text-[#A1A1AA]">Tags (comma separated)</Label>
              <Input
                value={newArticle.tags}
                onChange={(e) => setNewArticle({ ...newArticle, tags: e.target.value })}
                className="bg-[#1A1A1F] border-[#2A2A30] text-[#F5F5F7] mt-1"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setShowAddDialog(false)} className="text-[#71717A]">
              Cancel
            </Button>
            <Button onClick={handleAdd} className="bg-[#CDFF50] text-[#050505] hover:bg-[#d8ff6b]">
              Add Article
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  );
}
