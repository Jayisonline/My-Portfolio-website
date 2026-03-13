import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  mockProfile,
  mockSkills,
  mockProjects,
  mockExperience,
  mockArticles
} from '../data/mockData';

const PortfolioContext = createContext(null);

const STORAGE_KEY = 'portfolio_data';

function loadFromStorage() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return JSON.parse(stored);
  } catch (e) {
    console.warn('Failed to load from storage', e);
  }
  return null;
}

function saveToStorage(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    console.warn('Failed to save to storage', e);
  }
}

export function PortfolioProvider({ children }) {
  const stored = loadFromStorage();

  const [profile, setProfile] = useState(stored?.profile || mockProfile);
  const [skills, setSkills] = useState(stored?.skills || mockSkills);
  const [projects, setProjects] = useState(stored?.projects || mockProjects);
  const [experience, setExperience] = useState(stored?.experience || mockExperience);
  const [articles, setArticles] = useState(stored?.articles || mockArticles);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    saveToStorage({ profile, skills, projects, experience, articles });
  }, [profile, skills, projects, experience, articles]);

  const updateProfile = useCallback((updates) => {
    setProfile(prev => ({ ...prev, ...updates }));
  }, []);

  const updateProject = useCallback((id, updates) => {
    setProjects(prev => prev.map(p => p.id === id ? { ...p, ...updates } : p));
  }, []);

  const addProject = useCallback((project) => {
    setProjects(prev => [{ ...project, id: String(Date.now()) }, ...prev]);
  }, []);

  const deleteProject = useCallback((id) => {
    setProjects(prev => prev.filter(p => p.id !== id));
  }, []);

  const updateExperience = useCallback((id, updates) => {
    setExperience(prev => prev.map(e => e.id === id ? { ...e, ...updates } : e));
  }, []);

  const addExperience = useCallback((exp) => {
    setExperience(prev => [{ ...exp, id: String(Date.now()) }, ...prev]);
  }, []);

  const deleteExperience = useCallback((id) => {
    setExperience(prev => prev.filter(e => e.id !== id));
  }, []);

  const updateArticle = useCallback((id, updates) => {
    setArticles(prev => prev.map(a => a.id === id ? { ...a, ...updates } : a));
  }, []);

  const addArticle = useCallback((article) => {
    setArticles(prev => [{ ...article, id: String(Date.now()) }, ...prev]);
  }, []);

  const deleteArticle = useCallback((id) => {
    setArticles(prev => prev.filter(a => a.id !== id));
  }, []);

  const updateSkills = useCallback((newSkills) => {
    setSkills(newSkills);
  }, []);

  const toggleAdmin = useCallback(() => {
    setIsAdmin(prev => !prev);
  }, []);

  const resetToDefaults = useCallback(() => {
    setProfile(mockProfile);
    setSkills(mockSkills);
    setProjects(mockProjects);
    setExperience(mockExperience);
    setArticles(mockArticles);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  return (
    <PortfolioContext.Provider
      value={{
        profile, skills, projects, experience, articles, isAdmin,
        updateProfile, updateProject, addProject, deleteProject,
        updateExperience, addExperience, deleteExperience,
        updateArticle, addArticle, deleteArticle,
        updateSkills, toggleAdmin, resetToDefaults
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) throw new Error('usePortfolio must be used within PortfolioProvider');
  return ctx;
}
