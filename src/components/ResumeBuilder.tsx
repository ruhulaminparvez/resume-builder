'use client';

import React, { useState, useCallback } from 'react';
import { Resume, PersonalInfo, Experience, Education, Skill, Project, Certification, Language } from '@/types/resume';
import { PersonalInfoForm } from './forms/PersonalInfoForm';
import { ExperienceForm } from './forms/ExperienceForm';
import { EducationForm } from './forms/EducationForm';
import { SkillsForm } from './forms/SkillsForm';
import { ProjectsForm } from './forms/ProjectsForm';
import { CertificationsForm } from './forms/CertificationsForm';
import { LanguagesForm } from './forms/LanguagesForm';
import { ResumePreview } from './ResumePreview';
import { TemplateSelector } from './TemplateSelector';
import { ExportOptions } from './ExportOptions';
import { Plus, FileText, Eye, Download } from 'lucide-react';

type ActiveSection = 'personal' | 'experience' | 'education' | 'skills' | 'projects' | 'certifications' | 'languages' | 'preview' | 'templates' | 'export';

const initialResume: Resume = {
  id: '1',
  title: 'My Resume',
  personalInfo: {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: '',
    summary: ''
  },
  experience: [],
  education: [],
  skills: [],
  projects: [],
  certifications: [],
  languages: [],
  createdAt: new Date('2024-01-01T00:00:00.000Z'),
  updatedAt: new Date('2024-01-01T00:00:00.000Z')
};

export const ResumeBuilder: React.FC = () => {
  const [resume, setResume] = useState<Resume>(initialResume);
  const [activeSection, setActiveSection] = useState<ActiveSection>('personal');
  const [selectedTemplate, setSelectedTemplate] = useState<string>('professional');

  const updateResume = useCallback((updates: Partial<Resume>) => {
    setResume(prev => ({
      ...prev,
      ...updates,
      updatedAt: new Date()
    }));
  }, []);

  const updatePersonalInfo = useCallback((personalInfo: PersonalInfo) => {
    updateResume({ personalInfo });
  }, [updateResume]);

  const addExperience = useCallback((experience: Experience) => {
    updateResume({
      experience: [...resume.experience, experience]
    });
  }, [resume.experience, updateResume]);

  const updateExperience = useCallback((id: string, experience: Experience) => {
    updateResume({
      experience: resume.experience.map(exp => exp.id === id ? experience : exp)
    });
  }, [resume.experience, updateResume]);

  const removeExperience = useCallback((id: string) => {
    updateResume({
      experience: resume.experience.filter(exp => exp.id !== id)
    });
  }, [resume.experience, updateResume]);

  const addEducation = useCallback((education: Education) => {
    updateResume({
      education: [...resume.education, education]
    });
  }, [resume.education, updateResume]);

  const updateEducation = useCallback((id: string, education: Education) => {
    updateResume({
      education: resume.education.map(edu => edu.id === id ? education : edu)
    });
  }, [resume.education, updateResume]);

  const removeEducation = useCallback((id: string) => {
    updateResume({
      education: resume.education.filter(edu => edu.id !== id)
    });
  }, [resume.education, updateResume]);

  const addSkill = useCallback((skill: Skill) => {
    updateResume({
      skills: [...resume.skills, skill]
    });
  }, [resume.skills, updateResume]);

  const updateSkill = useCallback((id: string, skill: Skill) => {
    updateResume({
      skills: resume.skills.map(s => s.id === id ? skill : s)
    });
  }, [resume.skills, updateResume]);

  const removeSkill = useCallback((id: string) => {
    updateResume({
      skills: resume.skills.filter(s => s.id !== id)
    });
  }, [resume.skills, updateResume]);

  const addProject = useCallback((project: Project) => {
    updateResume({
      projects: [...resume.projects, project]
    });
  }, [resume.projects, updateResume]);

  const updateProject = useCallback((id: string, project: Project) => {
    updateResume({
      projects: resume.projects.map(p => p.id === id ? project : p)
    });
  }, [resume.projects, updateResume]);

  const removeProject = useCallback((id: string) => {
    updateResume({
      projects: resume.projects.filter(p => p.id !== id)
    });
  }, [resume.projects, updateResume]);

  const addCertification = useCallback((certification: Certification) => {
    updateResume({
      certifications: [...resume.certifications, certification]
    });
  }, [resume.certifications, updateResume]);

  const updateCertification = useCallback((id: string, certification: Certification) => {
    updateResume({
      certifications: resume.certifications.map(c => c.id === id ? certification : c)
    });
  }, [resume.certifications, updateResume]);

  const removeCertification = useCallback((id: string) => {
    updateResume({
      certifications: resume.certifications.filter(c => c.id !== id)
    });
  }, [resume.certifications, updateResume]);

  const addLanguage = useCallback((language: Language) => {
    updateResume({
      languages: [...resume.languages, language]
    });
  }, [resume.languages, updateResume]);

  const updateLanguage = useCallback((id: string, language: Language) => {
    updateResume({
      languages: resume.languages.map(l => l.id === id ? language : l)
    });
  }, [resume.languages, updateResume]);

  const removeLanguage = useCallback((id: string) => {
    updateResume({
      languages: resume.languages.filter(l => l.id !== id)
    });
  }, [resume.languages, updateResume]);

  const sections = [
    { id: 'personal', label: 'Personal Info', icon: FileText },
    { id: 'experience', label: 'Experience', icon: Plus },
    { id: 'education', label: 'Education', icon: Plus },
    { id: 'skills', label: 'Skills', icon: Plus },
    { id: 'projects', label: 'Projects', icon: Plus },
    { id: 'certifications', label: 'Certifications', icon: Plus },
    { id: 'languages', label: 'Languages', icon: Plus },
    { id: 'templates', label: 'Templates', icon: Eye },
    { id: 'preview', label: 'Preview', icon: Eye },
    { id: 'export', label: 'Export', icon: Download }
  ];

  const renderActiveSection = () => {
    switch (activeSection) {
      case 'personal':
        return <PersonalInfoForm personalInfo={resume.personalInfo} onUpdate={updatePersonalInfo} />;
      case 'experience':
        return (
          <ExperienceForm
            experiences={resume.experience}
            onAdd={addExperience}
            onUpdate={updateExperience}
            onRemove={removeExperience}
          />
        );
      case 'education':
        return (
          <EducationForm
            education={resume.education}
            onAdd={addEducation}
            onUpdate={updateEducation}
            onRemove={removeEducation}
          />
        );
      case 'skills':
        return (
          <SkillsForm
            skills={resume.skills}
            onAdd={addSkill}
            onUpdate={updateSkill}
            onRemove={removeSkill}
          />
        );
      case 'projects':
        return (
          <ProjectsForm
            projects={resume.projects}
            onAdd={addProject}
            onUpdate={updateProject}
            onRemove={removeProject}
          />
        );
      case 'certifications':
        return (
          <CertificationsForm
            certifications={resume.certifications}
            onAdd={addCertification}
            onUpdate={updateCertification}
            onRemove={removeCertification}
          />
        );
      case 'languages':
        return (
          <LanguagesForm
            languages={resume.languages}
            onAdd={addLanguage}
            onUpdate={updateLanguage}
            onRemove={removeLanguage}
          />
        );
      case 'templates':
        return <TemplateSelector selectedTemplate={selectedTemplate} onSelect={setSelectedTemplate} />;
      case 'preview':
        return <ResumePreview resume={resume} template={selectedTemplate} />;
      case 'export':
        return <ExportOptions resume={resume} template={selectedTemplate} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="border-b border-gray-200">
            <div className="px-6 py-4">
              <h1 className="text-2xl font-bold text-gray-900">Resume Builder</h1>
              <p className="text-gray-600 mt-1">Create a professional resume in minutes</p>
            </div>
          </div>

          <div className="flex">
            {/* Sidebar */}
            <div className="w-64 bg-gray-50 border-r border-gray-200">
              <nav className="p-4">
                <ul className="space-y-2">
                  {sections.map((section) => {
                    const Icon = section.icon;
                    return (
                      <li key={section.id}>
                        <button
                          onClick={() => setActiveSection(section.id as ActiveSection)}
                          className={`w-full flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors ${activeSection === section.id
                              ? 'bg-blue-100 text-blue-700'
                              : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                            }`}
                        >
                          <Icon className="w-4 h-4 mr-3" />
                          {section.label}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            </div>

            {/* Main Content */}
            <div className="flex-1 p-6">
              {renderActiveSection()}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
