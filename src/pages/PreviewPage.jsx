import React from 'react';
import { useNavigate } from 'react-router-dom';
import { usePortfolio } from '../context/PortfolioContext';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

const PreviewPage = () => {
  const navigate = useNavigate();
  const { portfolioData, theme, sections } = usePortfolio();
  const { personalInfo, skills, experience, projects, education, certifications, socialLinks } = portfolioData;

  const getThemeClasses = () => {
    const colorMap = {
      blue: 'text-blue-600',
      green: 'text-green-600',
      purple: 'text-purple-600',
      red: 'text-red-600',
      indigo: 'text-indigo-600',
      pink: 'text-pink-600'
    };

    const fontMap = {
      inter: 'font-inter',
      roboto: 'font-roboto',
      poppins: 'font-poppins'
    };

    const sizeMap = {
      small: 'text-sm',
      medium: 'text-base',
      large: 'text-lg'
    };

    return {
      accent: colorMap[theme.primaryColor] || 'text-blue-600',
      font: fontMap[theme.fontFamily] || 'font-inter',
      size: sizeMap[theme.fontSize] || 'text-base'
    };
  };

  const themeClasses = getThemeClasses();

  const exportToPDF = async () => {
    const element = document.getElementById('portfolio-preview');
    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      allowTaint: true
    });

    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const imgWidth = 210;
    const pageHeight = 295;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;
    let heightLeft = imgHeight;

    let position = 0;

    pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
    heightLeft -= pageHeight;

    while (heightLeft >= 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
    }

    pdf.save(`${personalInfo.name || 'portfolio'}.pdf`);
  };

  const generateShareableLink = () => {
    const portfolioUrl = window.location.origin + '/preview';
    navigator.clipboard.writeText(portfolioUrl);
    alert('Portfolio link copied to clipboard!');
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString + '-01');
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
  };

  return (
    <div className={`min-h-screen bg-gray-50 ${themeClasses.font} ${themeClasses.size}`}>
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200 px-3 sm:px-6 py-4 print:hidden">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <button
            onClick={() => navigate('/editor')}
            className="text-gray-600 hover:text-gray-900 font-medium text-sm sm:text-base"
          >
            ← Back to Editor
          </button>
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 w-full sm:w-auto">
            <button
              onClick={generateShareableLink}
              className="bg-gradient-to-r from-[#226BFF] to-[#65ADFF] hover:bg-gray-700 text-white px-3 sm:px-4 py-2 rounded-lg font-medium transition-colors text-sm sm:text-base"
            >
              <span className="hidden sm:inline">Share Portfolio</span>
              <span className="sm:hidden">Share</span>
            </button>
            <button
              onClick={exportToPDF}
              className="bg-blue-600 hover:bg-blue-700 text-white px-3 sm:px-4 py-2 rounded-lg font-medium transition-colors text-sm sm:text-base"
            >
              <span className="hidden sm:inline">Export as PDF</span>
              <span className="sm:hidden">Export PDF</span>
            </button>
          </div>
        </div>
      </header>

      {/* Portfolio Content */}
      <div id="portfolio-preview" className="max-w-4xl mx-auto p-4 sm:p-6 lg:p-8 bg-white m-4 sm:m-6 lg:m-8 shadow-lg rounded-lg print:shadow-none print:m-0">
        <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
          {/* Left Column - Profile Info */}
          <div className="lg:col-span-1 space-y-4 lg:space-y-6">
            {sections.personalInfo && (
              <div className="text-center">
                {personalInfo.profileImage && (
                  <img
                    src={personalInfo.profileImage}
                    alt={personalInfo.name}
                    className="w-32 h-32 rounded-full mx-auto mb-4 object-cover border-4 border-gray-200"
                  />
                )}
                <h1 className={`text-2xl font-bold text-gray-900 mb-2`}>
                  {personalInfo.name || 'Your Name'}
                </h1>
                {personalInfo.title && (
                  <p className={`${themeClasses.accent} font-semibold mb-4`}>
                    {personalInfo.title}
                  </p>
                )}
                {personalInfo.summary && (
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {personalInfo.summary}
                  </p>
                )}
              </div>
            )}

            {/* Contact Information */}
            {sections.personalInfo && (personalInfo.email || personalInfo.phone || personalInfo.location) && (
              <div>
                <h2 className={`font-semibold ${themeClasses.accent} mb-3 text-lg border-b border-gray-200 pb-1`}>
                  Contact
                </h2>
                <div className="space-y-2 text-sm">
                  {personalInfo.email && (
                    <div className="flex items-center">
                      <span className="text-gray-600">📧</span>
                      <span className="ml-2 text-gray-800">{personalInfo.email}</span>
                    </div>
                  )}
                  {personalInfo.phone && (
                    <div className="flex items-center">
                      <span className="text-gray-600">📱</span>
                      <span className="ml-2 text-gray-800">{personalInfo.phone}</span>
                    </div>
                  )}
                  {personalInfo.location && (
                    <div className="flex items-center">
                      <span className="text-gray-600">📍</span>
                      <span className="ml-2 text-gray-800">{personalInfo.location}</span>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Social Links */}
            {sections.socialLinks && Object.values(socialLinks).some(link => link) && (
              <div>
                <h2 className={`font-semibold ${themeClasses.accent} mb-3 text-lg border-b border-gray-200 pb-1`}>
                  Social Links
                </h2>
                <div className="space-y-2 text-sm">
                  {socialLinks.linkedin && (
                    <div className="flex items-center">
                      <span className="text-gray-600">💼</span>
                      <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" 
                         className="ml-2 text-blue-600 hover:underline">LinkedIn</a>
                    </div>
                  )}
                  {socialLinks.github && (
                    <div className="flex items-center">
                      <span className="text-gray-600">💻</span>
                      <a href={socialLinks.github} target="_blank" rel="noopener noreferrer"
                         className="ml-2 text-blue-600 hover:underline">GitHub</a>
                    </div>
                  )}
                  {socialLinks.website && (
                    <div className="flex items-center">
                      <span className="text-gray-600">🌐</span>
                      <a href={socialLinks.website} target="_blank" rel="noopener noreferrer"
                         className="ml-2 text-blue-600 hover:underline">Website</a>
                    </div>
                  )}
                  {socialLinks.twitter && (
                    <div className="flex items-center">
                      <span className="text-gray-600">🐦</span>
                      <a href={socialLinks.twitter} target="_blank" rel="noopener noreferrer"
                         className="ml-2 text-blue-600 hover:underline">Twitter</a>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Skills */}
            {sections.skills && skills.length > 0 && (
              <div>
                <h2 className={`font-semibold ${themeClasses.accent} mb-3 text-lg border-b border-gray-200 pb-1`}>
                  Skills
                </h2>
                <div className="space-y-3">
                  {skills.map((skill) => (
                    <div key={skill.id}>
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm font-medium text-gray-800">{skill.name}</span>
                        <span className="text-xs text-gray-600">{skill.level}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className={`bg-current h-2 rounded-full ${themeClasses.accent}`}
                          style={{
                            width: skill.level === 'Beginner' ? '25%' :
                                   skill.level === 'Intermediate' ? '50%' :
                                   skill.level === 'Advanced' ? '75%' : '100%'
                          }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column - Experience, Projects, Education */}
          <div className="lg:col-span-2 space-y-6 lg:space-y-8">
            {/* Experience */}
            {sections.experience && experience.length > 0 && (
              <div>
                <h2 className={`font-bold ${themeClasses.accent} mb-4 text-xl border-b-2 border-gray-200 pb-2`}>
                  Work Experience
                </h2>
                <div className="space-y-6">
                  {experience.map((exp) => (
                    <div key={exp.id} className="border-l-4 border-gray-200 pl-4">
                      <h3 className="font-semibold text-lg text-gray-900">{exp.title}</h3>
                      <div className={`${themeClasses.accent} font-medium`}>
                        {exp.company} {exp.location && `• ${exp.location}`}
                      </div>
                      <div className="text-sm text-gray-600 mb-2">
                        {formatDate(exp.startDate)} - {exp.current ? 'Present' : formatDate(exp.endDate)}
                      </div>
                      {exp.description && (
                        <p className="text-gray-700 text-sm leading-relaxed whitespace-pre-line">
                          {exp.description}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Projects */}
            {sections.projects && projects.length > 0 && (
              <div>
                <h2 className={`font-bold ${themeClasses.accent} mb-4 text-xl border-b-2 border-gray-200 pb-2`}>
                  Projects
                </h2>
                <div className="space-y-6">
                  {projects.map((project) => (
                    <div key={project.id} className="border-l-4 border-gray-200 pl-4">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-semibold text-lg text-gray-900">{project.title}</h3>
                        <div className="flex gap-2">
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded"
                            >
                              Live Demo
                            </a>
                          )}
                          {project.githubUrl && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded"
                            >
                              GitHub
                            </a>
                          )}
                        </div>
                      </div>
                      {project.description && (
                        <p className="text-gray-700 text-sm leading-relaxed mb-2">
                          {project.description}
                        </p>
                      )}
                      {project.technologies && project.technologies.length > 0 && (
                        <div className="flex flex-wrap gap-1 mb-2">
                          {project.technologies.map((tech, index) => (
                            <span
                              key={index}
                              className={`text-xs px-2 py-1 rounded ${themeClasses.accent} bg-current bg-opacity-10`}
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}
                      <div className="text-xs text-gray-600">
                        {formatDate(project.startDate)} - {formatDate(project.endDate)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Education */}
            {sections.education && education.length > 0 && (
              <div>
                <h2 className={`font-bold ${themeClasses.accent} mb-4 text-xl border-b-2 border-gray-200 pb-2`}>
                  Education
                </h2>
                <div className="space-y-4">
                  {education.map((edu) => (
                    <div key={edu.id} className="border-l-4 border-gray-200 pl-4">
                      <h3 className="font-semibold text-lg text-gray-900">{edu.degree}</h3>
                      <div className={`${themeClasses.accent} font-medium`}>
                        {edu.institution} {edu.location && `• ${edu.location}`}
                      </div>
                      <div className="flex justify-between items-center text-sm text-gray-600 mb-2">
                        <span>
                          {formatDate(edu.startDate)} - {formatDate(edu.endDate)}
                        </span>
                        {edu.gpa && <span>GPA: {edu.gpa}</span>}
                      </div>
                      {edu.description && (
                        <p className="text-gray-700 text-sm leading-relaxed">
                          {edu.description}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Certifications */}
            {sections.certifications && certifications.length > 0 && (
              <div>
                <h2 className={`font-bold ${themeClasses.accent} mb-4 text-xl border-b-2 border-gray-200 pb-2`}>
                  Certifications
                </h2>
                <div className="space-y-4">
                  {certifications.map((cert) => (
                    <div key={cert.id} className="border-l-4 border-gray-200 pl-4">
                      <h3 className="font-semibold text-lg text-gray-900">{cert.name}</h3>
                      <div className={`${themeClasses.accent} font-medium`}>
                        {cert.issuer}
                      </div>
                      <div className="text-sm text-gray-600 mb-1">
                        Issued: {formatDate(cert.issueDate)}
                        {cert.expiryDate && ` • Expires: ${formatDate(cert.expiryDate)}`}
                      </div>
                      {cert.credentialId && (
                        <div className="text-xs text-gray-600">
                          Credential ID: {cert.credentialId}
                        </div>
                      )}
                      {cert.credentialUrl && (
                        <a
                          href={cert.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-blue-600 hover:underline"
                        >
                          View Credential
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PreviewPage;