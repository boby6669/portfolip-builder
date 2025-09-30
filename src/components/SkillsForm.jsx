import React, { useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';

const SkillsForm = () => {
  const { portfolioData, updateSkills } = usePortfolio();
  const { skills } = portfolioData;
  const [newSkill, setNewSkill] = useState({ name: '', level: 'Intermediate' });

  const skillLevels = ['Beginner', 'Intermediate', 'Advanced', 'Expert'];

  const addSkill = () => {
    if (newSkill.name.trim()) {
      updateSkills([...skills, { ...newSkill, id: Date.now() }]);
      setNewSkill({ name: '', level: 'Intermediate' });
    }
  };

  const removeSkill = (id) => {
    updateSkills(skills.filter(skill => skill.id !== id));
  };

  const updateSkill = (id, field, value) => {
    updateSkills(skills.map(skill => 
      skill.id === id ? { ...skill, [field]: value } : skill
    ));
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-6">Skills</h2>
      
      {/* Add New Skill */}
      <div className="mb-6 p-4 bg-gray-50 rounded-lg">
        <h3 className="text-lg font-medium text-gray-900 mb-3">Add New Skill</h3>
        <div className="flex flex-col gap-3">
          <input
            type="text"
            value={newSkill.name}
            onChange={(e) => setNewSkill({ ...newSkill, name: e.target.value })}
            placeholder="Skill name (e.g., JavaScript, React, Python)"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <div className="flex flex-col sm:flex-row gap-3">
            <select
              value={newSkill.level}
              onChange={(e) => setNewSkill({ ...newSkill, level: e.target.value })}
              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {skillLevels.map(level => (
                <option key={level} value={level}>{level}</option>
              ))}
            </select>
            <button
              onClick={addSkill}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              Add Skill
            </button>
          </div>
        </div>
      </div>

      {/* Skills List */}
      <div className="space-y-4">
        {skills.length === 0 ? (
          <p className="text-gray-500 text-center py-8">No skills added yet. Add your first skill above!</p>
        ) : (
          skills.map((skill) => (
            <div key={skill.id} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 p-4 border border-gray-200 rounded-lg">
              <input
                type="text"
                value={skill.name}
                onChange={(e) => updateSkill(skill.id, 'name', e.target.value)}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <select
                value={skill.level}
                onChange={(e) => updateSkill(skill.id, 'level', e.target.value)}
                className="sm:w-32 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {skillLevels.map(level => (
                  <option key={level} value={level}>{level}</option>
                ))}
              </select>
              <button
                onClick={() => removeSkill(skill.id)}
                className="px-3 py-2 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-lg transition-colors text-sm"
              >
                Remove
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default SkillsForm;