import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { PortfolioProvider } from "./context/PortfolioContext";
import Header from "./components/portfolio/Header";
import HeroSection from "./components/portfolio/HeroSection";
import AboutSection from "./components/portfolio/AboutSection";
import ProjectsSection from "./components/portfolio/ProjectsSection";
import ExperienceSection from "./components/portfolio/ExperienceSection";
import ArticlesSection from "./components/portfolio/ArticlesSection";
import Footer from "./components/portfolio/Footer";

const Home = () => {
  return (
    <div className="min-h-screen bg-[#050505]">
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <ExperienceSection />
        <ArticlesSection />
        <Footer />
      </main>
    </div>
  );
};

function App() {
  return (
    <PortfolioProvider>
      <div className="App">
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
          </Routes>
        </BrowserRouter>
      </div>
    </PortfolioProvider>
  );
}

export default App;
