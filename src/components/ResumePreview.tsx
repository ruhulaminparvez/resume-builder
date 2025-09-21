'use client';

import React from 'react';
import { Resume } from '@/types/resume';
import { Mail, Phone, MapPin, Globe, Linkedin, Github, Building2, GraduationCap, Award, Globe as GlobeIcon } from 'lucide-react';

interface ResumePreviewProps {
  resume: Resume;
  template: string;
}

export const ResumePreview: React.FC<ResumePreviewProps> = ({ resume, template: _template }) => { // eslint-disable-line @typescript-eslint/no-unused-vars
  const { personalInfo, experience, education, skills, projects, certifications, languages } = resume;

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Beginner': return 'bg-red-100 text-red-800';
      case 'Intermediate': return 'bg-yellow-100 text-yellow-800';
      case 'Advanced': return 'bg-blue-100 text-blue-800';
      case 'Expert': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getProficiencyColor = (proficiency: string) => {
    switch (proficiency) {
      case 'Basic': return 'bg-red-100 text-red-800';
      case 'Conversational': return 'bg-yellow-100 text-yellow-800';
      case 'Professional': return 'bg-blue-100 text-blue-800';
      case 'Native': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const groupedSkills = skills.reduce((acc, skill) => {
    const category = skill.category || 'Other';
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(skill);
    return acc;
  }, {} as Record<string, typeof skills>);

  return (
    <div className="space-y-6 resume-preview-print">
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Resume Preview</h2>
        <p className="text-gray-600 mb-6">Preview your resume with the selected template.</p>
      </div>

      <div className="bg-white border rounded-lg shadow-lg p-8 max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {personalInfo.firstName} {personalInfo.lastName}
          </h1>
          <div className="flex flex-wrap justify-center items-center text-gray-600 space-x-4 mb-4">
            {personalInfo.email && (
              <div className="flex items-center">
                <Mail className="w-4 h-4 mr-1" />
                <span>{personalInfo.email}</span>
              </div>
            )}
            {personalInfo.phone && (
              <div className="flex items-center">
                <Phone className="w-4 h-4 mr-1" />
                <span>{personalInfo.phone}</span>
              </div>
            )}
            {personalInfo.city && personalInfo.state && (
              <div className="flex items-center">
                <MapPin className="w-4 h-4 mr-1" />
                <span>{personalInfo.city}, {personalInfo.state}</span>
              </div>
            )}
          </div>
          <div className="flex flex-wrap justify-center items-center text-blue-600 space-x-4">
            {personalInfo.website && (
              <a href={personalInfo.website} className="flex items-center hover:underline">
                <Globe className="w-4 h-4 mr-1" />
                <span>Website</span>
              </a>
            )}
            {personalInfo.linkedin && (
              <a href={personalInfo.linkedin} className="flex items-center hover:underline">
                <Linkedin className="w-4 h-4 mr-1" />
                <span>LinkedIn</span>
              </a>
            )}
            {personalInfo.github && (
              <a href={personalInfo.github} className="flex items-center hover:underline">
                <Github className="w-4 h-4 mr-1" />
                <span>GitHub</span>
              </a>
            )}
          </div>
        </div>

        {/* Professional Summary */}
        {personalInfo.summary && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-3 border-b border-gray-300 pb-1">
              Professional Summary
            </h2>
            <p className="text-gray-700 leading-relaxed">{personalInfo.summary}</p>
          </div>
        )}

        {/* Experience */}
        {experience.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4 border-b border-gray-300 pb-1">
              Professional Experience
            </h2>
            <div className="space-y-6">
              {experience.map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-semibold text-gray-900">{exp.position}</h3>
                      <div className="flex items-center text-gray-600">
                        <Building2 className="w-4 h-4 mr-1" />
                        <span className="mr-4">{exp.company}</span>
                        <MapPin className="w-4 h-4 mr-1" />
                        <span>{exp.location}</span>
                      </div>
                    </div>
                    <div className="text-gray-600 text-sm">
                      {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                    </div>
                  </div>
                  {exp.description && (
                    <p className="text-gray-700 mb-2">{exp.description}</p>
                  )}
                  {exp.achievements.length > 0 && exp.achievements[0] && (
                    <ul className="list-disc list-inside text-gray-700 space-y-1">
                      {exp.achievements.map((achievement, index) => (
                        achievement && <li key={index}>{achievement}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Education */}
        {education.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4 border-b border-gray-300 pb-1">
              Education
            </h2>
            <div className="space-y-4">
              {education.map((edu) => (
                <div key={edu.id}>
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-semibold text-gray-900">{edu.degree}</h3>
                      <div className="flex items-center text-gray-600">
                        <GraduationCap className="w-4 h-4 mr-1" />
                        <span className="mr-4">{edu.institution}</span>
                        <MapPin className="w-4 h-4 mr-1" />
                        <span>{edu.location}</span>
                      </div>
                      <p className="text-gray-700">{edu.field}</p>
                      {edu.gpa && <p className="text-gray-600 text-sm">GPA: {edu.gpa}</p>}
                    </div>
                    <div className="text-gray-600 text-sm">
                      {edu.startDate} - {edu.endDate}
                    </div>
                  </div>
                  {edu.achievements.length > 0 && edu.achievements[0] && (
                    <ul className="list-disc list-inside text-gray-700 space-y-1">
                      {edu.achievements.map((achievement, index) => (
                        achievement && <li key={index}>{achievement}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Skills */}
        {skills.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4 border-b border-gray-300 pb-1">
              Skills
            </h2>
            <div className="space-y-4">
              {Object.entries(groupedSkills).map(([category, categorySkills]) => (
                <div key={category}>
                  <h3 className="font-medium text-gray-900 mb-2">{category}</h3>
                  <div className="flex flex-wrap gap-2">
                    {categorySkills.map((skill) => (
                      <span
                        key={skill.id}
                        className={`px-3 py-1 rounded-full text-sm ${getLevelColor(skill.level)}`}
                      >
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Projects */}
        {projects.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4 border-b border-gray-300 pb-1">
              Projects
            </h2>
            <div className="space-y-4">
              {projects.map((project) => (
                <div key={project.id}>
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-semibold text-gray-900">{project.name}</h3>
                      <div className="flex items-center text-gray-600 text-sm">
                        <span>{project.startDate} - {project.endDate}</span>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      {project.url && (
                        <a href={project.url} className="text-blue-600 hover:underline text-sm">
                          Live Demo
                        </a>
                      )}
                      {project.github && (
                        <a href={project.github} className="text-gray-600 hover:underline text-sm">
                          GitHub
                        </a>
                      )}
                    </div>
                  </div>
                  <p className="text-gray-700 mb-2">{project.description}</p>
                  {project.technologies.length > 0 && project.technologies[0] && (
                    <div className="flex flex-wrap gap-1">
                      {project.technologies.map((tech, index) => (
                        tech && (
                          <span key={index} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                            {tech}
                          </span>
                        )
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Certifications */}
        {certifications.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4 border-b border-gray-300 pb-1">
              Certifications
            </h2>
            <div className="space-y-3">
              {certifications.map((cert) => (
                <div key={cert.id} className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold text-gray-900">{cert.name}</h3>
                    <div className="flex items-center text-gray-600">
                      <Award className="w-4 h-4 mr-1" />
                      <span className="mr-4">{cert.issuer}</span>
                      <span className="text-sm">
                        {cert.date}
                        {cert.expiryDate && ` - ${cert.expiryDate}`}
                      </span>
                    </div>
                    {cert.credentialId && (
                      <p className="text-gray-600 text-sm">Credential ID: {cert.credentialId}</p>
                    )}
                  </div>
                  {cert.url && (
                    <a href={cert.url} className="text-blue-600 hover:underline text-sm">
                      View Certificate
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Languages */}
        {languages.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4 border-b border-gray-300 pb-1">
              Languages
            </h2>
            <div className="flex flex-wrap gap-3">
              {languages.map((language) => (
                <div key={language.id} className="flex items-center space-x-2">
                  <GlobeIcon className="w-4 h-4 text-gray-600" />
                  <span className="font-medium text-gray-900">{language.name}</span>
                  <span className={`px-2 py-1 text-xs rounded-full ${getProficiencyColor(language.proficiency)}`}>
                    {language.proficiency}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
