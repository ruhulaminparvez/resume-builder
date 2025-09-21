'use client';

import React from 'react';
import { ResumeTemplate } from '@/types/resume';
import { Check } from 'lucide-react';

interface TemplateSelectorProps {
  selectedTemplate: string;
  onSelect: (templateId: string) => void;
}

const templates: ResumeTemplate[] = [
  {
    id: 'professional',
    name: 'Professional',
    description: 'Clean and traditional design perfect for corporate environments',
    preview: '/api/placeholder/300/400',
    category: 'Professional'
  },
  {
    id: 'modern',
    name: 'Modern',
    description: 'Contemporary design with bold typography and clean layouts',
    preview: '/api/placeholder/300/400',
    category: 'Modern'
  },
  {
    id: 'creative',
    name: 'Creative',
    description: 'Eye-catching design ideal for creative professionals',
    preview: '/api/placeholder/300/400',
    category: 'Creative'
  },
  {
    id: 'minimal',
    name: 'Minimal',
    description: 'Simple and elegant design focusing on content',
    preview: '/api/placeholder/300/400',
    category: 'Minimal'
  },
  {
    id: 'executive',
    name: 'Executive',
    description: 'Sophisticated design for senior-level positions',
    preview: '/api/placeholder/300/400',
    category: 'Professional'
  },
  {
    id: 'tech',
    name: 'Tech',
    description: 'Modern design tailored for technology professionals',
    preview: '/api/placeholder/300/400',
    category: 'Modern'
  }
];

export const TemplateSelector: React.FC<TemplateSelectorProps> = ({ selectedTemplate, onSelect }) => {
  const categories = Array.from(new Set(templates.map(t => t.category)));

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Choose a Template</h2>
        <p className="text-gray-600 mb-6">Select a template that best represents your professional style.</p>
      </div>

      {categories.map((category) => (
        <div key={category} className="space-y-4">
          <h3 className="text-lg font-medium text-gray-900 border-b border-gray-200 pb-2">
            {category} Templates
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {templates
              .filter(template => template.category === category)
              .map((template) => (
                <div
                  key={template.id}
                  className={`relative border-2 rounded-lg p-4 cursor-pointer transition-all ${selectedTemplate === template.id
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                    }`}
                  onClick={() => onSelect(template.id)}
                >
                  {selectedTemplate === template.id && (
                    <div className="absolute top-2 right-2 bg-blue-500 text-white rounded-full p-1">
                      <Check className="w-4 h-4" />
                    </div>
                  )}

                  <div className="aspect-[3/4] bg-gray-100 rounded-md mb-4 flex items-center justify-center">
                    <div className="text-center text-gray-500">
                      <div className="w-16 h-20 bg-gray-300 rounded mx-auto mb-2"></div>
                      <p className="text-sm">Template Preview</p>
                    </div>
                  </div>

                  <h4 className="font-semibold text-gray-900 mb-2">{template.name}</h4>
                  <p className="text-sm text-gray-600">{template.description}</p>
                </div>
              ))}
          </div>
        </div>
      ))}

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h4 className="font-medium text-blue-900 mb-2">Template Preview</h4>
        <p className="text-sm text-blue-700">
          You can preview how your resume will look with the selected template in the Preview section.
          All templates are optimized for ATS (Applicant Tracking Systems) compatibility.
        </p>
      </div>
    </div>
  );
};
