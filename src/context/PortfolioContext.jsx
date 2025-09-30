import React, { createContext, useContext, useState, useEffect } from 'react';

const PortfolioContext = createContext();

export const usePortfolio = () => {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error('usePortfolio must be used within a PortfolioProvider');
  }
  return context;
};

const initialPortfolioData = {
  personalInfo: {
    name: '',
    title: '',
    email: '',
    phone: '',
    location: '',
    profileImage: '',
    summary: ''
  },
  skills: [],
  experience: [],
  projects: [],
  education: [],
  certifications: [],
  socialLinks: {
    linkedin: '',
    github: '',
    website: '',
    twitter: ''
  }
};

const initialTheme = {
  primaryColor: 'blue',
  fontFamily: 'inter',
  fontSize: 'medium'
};

const initialSections = {
  personalInfo: true,
  skills: true,
  experience: true,
  projects: true,
  education: true,
  certifications: false,
  socialLinks: true
};

export const PortfolioProvider = ({ children }) => {
  const [portfolioData, setPortfolioData] = useState(initialPortfolioData);
  const [theme, setTheme] = useState(initialTheme);
  const [sections, setSections] = useState(initialSections);

  // Load data from localStorage on mount
  useEffect(() => {
    try {
      const savedData = localStorage.getItem('portfolioData');
      const savedTheme = localStorage.getItem('portfolioTheme');
      const savedSections = localStorage.getItem('portfolioSections');

      if (savedData) {
        const parsedData = JSON.parse(savedData);
        setPortfolioData(parsedData);
      }
      if (savedTheme) {
        const parsedTheme = JSON.parse(savedTheme);
        setTheme(parsedTheme);
      }
      if (savedSections) {
        const parsedSections = JSON.parse(savedSections);
        setSections(parsedSections);
      }
    } catch (error) {
      console.warn('Error loading data from localStorage, clearing corrupted data:', error);
      // Clear corrupted localStorage data
      localStorage.removeItem('portfolioData');
      localStorage.removeItem('portfolioTheme');
      localStorage.removeItem('portfolioSections');
    }
  }, []);

  // Save data to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('portfolioData', JSON.stringify(portfolioData));
  }, [portfolioData]);

  useEffect(() => {
    localStorage.setItem('portfolioTheme', JSON.stringify(theme));
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('portfolioSections', JSON.stringify(sections));
  }, [sections]);

  const updatePersonalInfo = (field, value) => {
    setPortfolioData(prev => ({
      ...prev,
      personalInfo: {
        ...prev.personalInfo,
        [field]: value
      }
    }));
  };

  const updateSkills = (skills) => {
    setPortfolioData(prev => ({
      ...prev,
      skills
    }));
  };

  const updateExperience = (experience) => {
    setPortfolioData(prev => ({
      ...prev,
      experience
    }));
  };

  const updateProjects = (projects) => {
    setPortfolioData(prev => ({
      ...prev,
      projects
    }));
  };

  const updateEducation = (education) => {
    setPortfolioData(prev => ({
      ...prev,
      education
    }));
  };

  const updateCertifications = (certifications) => {
    setPortfolioData(prev => ({
      ...prev,
      certifications
    }));
  };

  const updateSocialLinks = (field, value) => {
    setPortfolioData(prev => ({
      ...prev,
      socialLinks: {
        ...prev.socialLinks,
        [field]: value
      }
    }));
  };

  const toggleSection = (sectionName) => {
    setSections(prev => ({
      ...prev,
      [sectionName]: !prev[sectionName]
    }));
  };

  const updateTheme = (newTheme) => {
    setTheme(prev => ({
      ...prev,
      ...newTheme
    }));
  };

  const resetPortfolio = () => {
    setPortfolioData(initialPortfolioData);
    setTheme(initialTheme);
    setSections(initialSections);
    localStorage.removeItem('portfolioData');
    localStorage.removeItem('portfolioTheme');
    localStorage.removeItem('portfolioSections');
  };

  const value = {
    portfolioData,
    theme,
    sections,
    updatePersonalInfo,
    updateSkills,
    updateExperience,
    updateProjects,
    updateEducation,
    updateCertifications,
    updateSocialLinks,
    toggleSection,
    updateTheme,
    resetPortfolio
  };

  return (
    <PortfolioContext.Provider value={value}>
      {children}
    </PortfolioContext.Provider>
  );
};