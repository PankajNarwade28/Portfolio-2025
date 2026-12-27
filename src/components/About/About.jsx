import React, { useState } from "react";
import { CodeXml, GraduationCap, Trophy, UserRound } from "lucide-react";
import "./About.css";  
import "./style.css"
import { Button } from "../ui/button";
import { Skills } from "./Tabs/Skills/Skills"; 
import { Achievement } from "./Tabs/Achievement/Achievement";
import AboutMe from "./Tabs/Aboutme/Aboutme";
import EducationSection from "./Tabs/Education/Education";

export const About = () => {
  const [activeTab, setActiveTab] = useState('about'); 

  const handleTabClick = (tab) => {
    setActiveTab(tab);
  };

  

  return (
    <div className="about-container" id="About">
      <div className="about-background">
        <div className="floating-particles">
          {Array.from({ length: 15 }).map((_, i) => (
            <div key={i} className={`particle particle-${i}`}></div>
          ))}
        </div>
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
      </div>

      <div className="section-navigation">
        <div className="nav-container-about">
          {[
            { id: 'about', label: 'About Me', Icon: UserRound },
            { id: 'skills', label: 'Skills', Icon: CodeXml },
            { id: 'education', label: 'Education', Icon: GraduationCap },
            { id: 'achievements', label: 'Achievements', Icon: Trophy }
          ].map((tab) => (
            <Button
              key={tab.id}
              variant="ghost"
              className={`nav-tab ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => handleTabClick(tab.id)}
              aria-pressed={activeTab === tab.id}
            >
              <tab.Icon className="tab-icon" aria-hidden="true" />
              <span className="tab-label">{tab.label}</span>
            </Button>
          ))}
        </div>
      </div>

      <div className="content-wrapper">
       
        {activeTab === 'about' && (
          <div className="content-section about-section">
            <AboutMe />
          </div>
        )}

        {activeTab === 'skills' && (
          <div className="content-section skills-section">
            <Skills activeTab={activeTab} />
          </div>
        )}

        {activeTab === 'education' && (
          <div className="content-section education-section">
           <EducationSection />
          </div>
        )}

        {activeTab === 'achievements' && (
          <div className="content-section achievements-section">
            <Achievement />
          </div>
        )}
      </div>
    </div>
  );
};