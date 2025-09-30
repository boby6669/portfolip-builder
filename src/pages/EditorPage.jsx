import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePortfolio } from '../context/PortfolioContext';
import Sidebar from '../components/Sidebar';
import PersonalInfoForm from '../components/PersonalInfoForm';
import SkillsForm from '../components/SkillsForm';
import ExperienceForm from '../components/ExperienceForm';
import ProjectsForm from '../components/ProjectsForm';
import EducationForm from '../components/EducationForm';
import CertificationsForm from '../components/CertificationsForm';
import SocialLinksForm from '../components/SocialLinksForm';

const EditorPage = () => {
  const navigate = useNavigate();
  const { sections } = usePortfolio();
  const [activeTab, setActiveTab] = useState('personalInfo');

  const tabs = [
    { id: 'personalInfo', label: 'Personal Info', enabled: sections.personalInfo },
    { id: 'skills', label: 'Skills', enabled: sections.skills },
    { id: 'experience', label: 'Experience', enabled: sections.experience },
    { id: 'projects', label: 'Projects', enabled: sections.projects },
    { id: 'education', label: 'Education', enabled: sections.education },
    { id: 'certifications', label: 'Certifications', enabled: sections.certifications },
    { id: 'socialLinks', label: 'Social Links', enabled: sections.socialLinks }
  ];

  const renderActiveForm = () => {
    switch (activeTab) {
      case 'personalInfo':
        return <PersonalInfoForm />;
      case 'skills':
        return <SkillsForm />;
      case 'experience':
        return <ExperienceForm />;
      case 'projects':
        return <ProjectsForm />;
      case 'education':
        return <EducationForm />;
      case 'certifications':
        return <CertificationsForm />;
      case 'socialLinks':
        return <SocialLinksForm />;
      default:
        return <PersonalInfoForm />;
    }
  };

  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-gray-50">
      {/* Sidebar - Hidden on mobile, shown as drawer */}
      <Sidebar />
      
      {/* Main Content */}
      <div className="flex-1 flex flex-col lg:ml-0 pt-16 lg:pt-0">
        {/* Header */}
        <header className="bg-white shadow-sm border-b border-gray-200 px-4 sm:px-6 py-4 lg:mt-0 -mt-16">
          <div className="flex items-center justify-between">
            <h1 className="text-xl sm:text-2xl font-bold text-gray-900 ml-16 lg:ml-0">Portfolio Editor</h1>
            <button
              onClick={() => navigate('/preview')}
              className="bg-gradient-to-r from-[#00DA83] to-[#009BB3] hover:bg-blue-700 text-white px-3 sm:px-4 py-2 rounded-lg font-medium transition-colors text-sm sm:text-base"
            >
              <span className="hidden sm:inline">Preview Portfolio</span>
              <span className="sm:hidden">Preview</span>
            </button>
          </div>
        </header>

        {/* Navigation Tabs */}
        <nav className="bg-white border-b border-gray-200 px-2 sm:px-6">
          <div className="flex space-x-2 sm:space-x-8 overflow-x-auto scrollbar-hide">
            {tabs.filter(tab => tab.enabled).map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-3 sm:py-4 px-2 sm:px-3 border-b-2 font-medium text-xs sm:text-sm whitespace-nowrap transition-colors ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </nav>

        {/* Form Content */}
        <main className="flex-1 overflow-y-auto p-3 sm:p-6">
          <div className="max-w-4xl mx-auto">
            {renderActiveForm()}
          </div>
        </main>
      </div>
    </div>
  );
};

export default EditorPage;