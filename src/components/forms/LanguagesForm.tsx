'use client';

import React, { useState } from 'react';
import { Language } from '@/types/resume';
import { Trash2, Edit, Globe } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';

interface LanguagesFormProps {
  languages: Language[];
  onAdd: (language: Language) => void;
  onUpdate: (id: string, language: Language) => void;
  onRemove: (id: string) => void;
}

const initialLanguage: Omit<Language, 'id'> = {
  name: '',
  proficiency: 'Professional'
};

const proficiencyLevels: Language['proficiency'][] = ['Basic', 'Conversational', 'Professional', 'Native'];

export const LanguagesForm: React.FC<LanguagesFormProps> = ({
  languages,
  onAdd,
  onUpdate,
  onRemove
}) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Omit<Language, 'id'>>(initialLanguage);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      onUpdate(editingId, { ...formData, id: editingId });
      setEditingId(null);
    } else {
      onAdd({ ...formData, id: uuidv4() });
    }
    setFormData(initialLanguage);
  };

  const handleEdit = (language: Language) => {
    setFormData(language);
    setEditingId(language.id);
  };

  const handleCancel = () => {
    setFormData(initialLanguage);
    setEditingId(null);
  };

  const handleChange = (field: keyof Omit<Language, 'id'>, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const getProficiencyColor = (proficiency: Language['proficiency']) => {
    switch (proficiency) {
      case 'Basic': return 'bg-red-100 text-red-800';
      case 'Conversational': return 'bg-yellow-100 text-yellow-800';
      case 'Professional': return 'bg-blue-100 text-blue-800';
      case 'Native': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Languages</h2>
        <p className="text-gray-600 mb-6">Add the languages you speak and your proficiency level.</p>
      </div>

      {/* Languages List */}
      {languages.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-lg font-medium text-gray-900">Your Languages</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {languages.map((language) => (
              <div key={language.id} className="bg-gray-50 rounded-lg p-4 border">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900">{language.name}</h4>
                    <span className={`inline-block px-2 py-1 text-xs rounded-full mt-1 ${getProficiencyColor(language.proficiency)}`}>
                      {language.proficiency}
                    </span>
                  </div>
                  <div className="flex space-x-2 ml-4">
                    <button
                      onClick={() => handleEdit(language)}
                      className="p-2 text-blue-600 hover:bg-blue-100 rounded-md transition-colors"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onRemove(language.id)}
                      className="p-2 text-red-600 hover:bg-red-100 rounded-md transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Add/Edit Form */}
      <div className="bg-white border rounded-lg p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">
          {editingId ? 'Edit Language' : 'Add New Language'}
        </h3>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                <Globe className="w-4 h-4 inline mr-2" />
                Language *
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => handleChange('name', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Spanish, French, Mandarin..."
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Proficiency Level *
              </label>
              <select
                value={formData.proficiency}
                onChange={(e) => handleChange('proficiency', e.target.value as Language['proficiency'])}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              >
                {proficiencyLevels.map((level) => (
                  <option key={level} value={level}>
                    {level}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex space-x-4">
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
            >
              {editingId ? 'Update Language' : 'Add Language'}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={handleCancel}
                className="px-4 py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-colors"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};
