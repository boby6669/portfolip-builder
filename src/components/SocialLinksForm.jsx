import React from 'react';
import { usePortfolio } from '../context/PortfolioContext';

const SocialLinksForm = () => {
  const { portfolioData, updateSocialLinks } = usePortfolio();
  const { socialLinks } = portfolioData;

  const socialPlatforms = [
    {
      key: 'linkedin',
      label: 'LinkedIn',
      placeholder: 'https://linkedin.com/in/yourprofile',
      icon: '💼'
    },
    {
      key: 'github',
      label: 'GitHub',
      placeholder: 'https://github.com/yourusername',
      icon: '💻'
    },
    {
      key: 'website',
      label: 'Personal Website',
      placeholder: 'https://yourwebsite.com',
      icon: '🌐'
    },
    {
      key: 'twitter',
      label: 'Twitter/X',
      placeholder: 'https://twitter.com/yourusername',
      icon: '🐦'
    }
  ];

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-6">Social Links</h2>
      
      <div className="space-y-4">
        {socialPlatforms.map((platform) => (
          <div key={platform.key}>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <span className="flex items-center gap-2">
                <span>{platform.icon}</span>
                {platform.label}
              </span>
            </label>
            <input
              type="url"
              value={socialLinks[platform.key] || ''}
              onChange={(e) => updateSocialLinks(platform.key, e.target.value)}
              placeholder={platform.placeholder}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-blue-50 rounded-lg">
        <h3 className="text-sm font-medium text-blue-900 mb-2">💡 Tips:</h3>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>• Make sure your social profiles are professional and up-to-date</li>
          <li>• Include links that are relevant to your career and showcase your work</li>
          <li>• You can leave any fields empty if you don't use that platform</li>
          <li>• Double-check that your URLs are correct and accessible</li>
        </ul>
      </div>
    </div>
  );
};

export default SocialLinksForm;