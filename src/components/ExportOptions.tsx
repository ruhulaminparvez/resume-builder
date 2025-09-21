'use client';

import React, { useState } from 'react';
import { Resume } from '@/types/resume';
import { Download, FileText, Mail } from 'lucide-react';
import jsPDF from 'jspdf';

interface ExportOptionsProps {
  resume: Resume;
  template: string;
}

export const ExportOptions: React.FC<ExportOptionsProps> = ({ resume, template: _template }) => { // eslint-disable-line @typescript-eslint/no-unused-vars
  const [isGenerating, setIsGenerating] = useState(false);

  // Check if resume has sufficient data to enable export/email
  const hasResumeData = () => {
    const { personalInfo, experience, education, skills } = resume;

    // Check if personal info has required fields
    const hasPersonalInfo = personalInfo.firstName &&
      personalInfo.lastName &&
      personalInfo.email &&
      personalInfo.phone;

    // Check if at least one section has data
    const hasContent = experience.length > 0 ||
      education.length > 0 ||
      skills.length > 0 ||
      resume.projects.length > 0 ||
      resume.certifications.length > 0;

    return hasPersonalInfo && hasContent;
  };

  const isResumeDataAvailable = hasResumeData();


  const generateSimplePDF = () => {
    const doc = new jsPDF();
    let yPosition = 20;
    const pageWidth = doc.internal.pageSize.getWidth();
    const margin = 20;
    const contentWidth = pageWidth - (margin * 2);

    // Helper function to add text
    const addText = (text: string, fontSize: number, isBold = false, color = '#000000') => {
      doc.setFontSize(fontSize);
      doc.setFont('helvetica', isBold ? 'bold' : 'normal');
      doc.setTextColor(color);

      const lines = doc.splitTextToSize(text, contentWidth);
      doc.text(lines, margin, yPosition);
      yPosition += lines.length * (fontSize * 0.4) + 5;
    };

    // Helper function to add section header
    const addSectionHeader = (title: string) => {
      yPosition += 10;
      addText(title, 14, true, '#2c3e50');
      doc.setLineWidth(0.5);
      doc.line(margin, yPosition - 2, pageWidth - margin, yPosition - 2);
      yPosition += 5;
    };

    // Header
    const { personalInfo } = resume;
    addText(`${personalInfo.firstName} ${personalInfo.lastName}`, 20, true, '#2c3e50');
    addText(personalInfo.email, 12);
    addText(personalInfo.phone, 12);
    if (personalInfo.city && personalInfo.state) {
      addText(`${personalInfo.city}, ${personalInfo.state}`, 12);
    }

    // Summary
    if (personalInfo.summary) {
      addSectionHeader('Professional Summary');
      addText(personalInfo.summary, 11);
    }

    // Experience
    if (resume.experience.length > 0) {
      addSectionHeader('Professional Experience');
      resume.experience.forEach((exp) => {
        addText(exp.position, 12, true);
        addText(`${exp.company} | ${exp.location}`, 11);
        addText(`${exp.startDate} - ${exp.current ? 'Present' : exp.endDate}`, 10, false, '#666666');
        if (exp.description) addText(exp.description, 10);
        if (exp.achievements.length > 0) {
          exp.achievements.forEach((achievement) => {
            if (achievement) addText(`• ${achievement}`, 10);
          });
        }
        yPosition += 5;
      });
    }

    // Education
    if (resume.education.length > 0) {
      addSectionHeader('Education');
      resume.education.forEach((edu) => {
        addText(`${edu.degree} in ${edu.field}`, 12, true);
        addText(edu.institution, 11);
        addText(`${edu.location} | ${edu.startDate} - ${edu.endDate}`, 10, false, '#666666');
        if (edu.gpa) addText(`GPA: ${edu.gpa}`, 10);
        if (edu.achievements.length > 0) {
          edu.achievements.forEach((achievement) => {
            if (achievement) addText(`• ${achievement}`, 10);
          });
        }
        yPosition += 5;
      });
    }

    // Skills
    if (resume.skills.length > 0) {
      addSectionHeader('Skills');
      const skillsByCategory = resume.skills.reduce((acc, skill) => {
        const category = skill.category || 'Other';
        if (!acc[category]) acc[category] = [];
        acc[category].push(skill.name);
        return acc;
      }, {} as Record<string, string[]>);

      Object.entries(skillsByCategory).forEach(([category, skills]) => {
        addText(`${category}: ${skills.join(', ')}`, 11);
      });
    }

    // Projects
    if (resume.projects.length > 0) {
      addSectionHeader('Projects');
      resume.projects.forEach((project) => {
        addText(project.name, 12, true);
        addText(`${project.startDate} - ${project.endDate}`, 10, false, '#666666');
        if (project.description) addText(project.description, 10);
        if (project.technologies.length > 0) {
          addText(`Technologies: ${project.technologies.filter(tech => tech).join(', ')}`, 10);
        }
        yPosition += 5;
      });
    }

    // Certifications
    if (resume.certifications.length > 0) {
      addSectionHeader('Certifications');
      resume.certifications.forEach((cert) => {
        addText(cert.name, 12, true);
        addText(cert.issuer, 11);
        addText(`Issued: ${cert.date}`, 10, false, '#666666');
        if (cert.expiryDate) addText(`Expires: ${cert.expiryDate}`, 10, false, '#666666');
        yPosition += 5;
      });
    }

    // Languages
    if (resume.languages.length > 0) {
      addSectionHeader('Languages');
      resume.languages.forEach((lang) => {
        addText(`${lang.name} - ${lang.proficiency}`, 11);
      });
    }

    return doc;
  };

  const handleExportPDF = async () => {
    setIsGenerating(true);
    try {
      // Use the same print approach as the print button
      handlePrintResume();
    } catch (error) {
      console.error('Print approach failed:', error);

      try {
        // Fallback to simple text-based PDF
        console.log('Falling back to simple PDF generation...');
        const pdf = generateSimplePDF();
        const fileName = `${resume.personalInfo.firstName}_${resume.personalInfo.lastName}_Resume.pdf`;
        pdf.save(fileName);
      } catch (fallbackError) {
        console.error('Simple PDF generation also failed:', fallbackError);
        alert('Unable to generate PDF. Please try using the print function in your browser (Ctrl+P) and save as PDF instead.');
      }
    } finally {
      setIsGenerating(false);
    }
  };


  const handlePrintResume = () => {
    // Simply trigger the browser's print dialog
    // The user can then save as PDF from the print dialog
    window.print();
  };

  const handleEmailResume = () => {
    const subject = encodeURIComponent(`${resume.personalInfo.firstName} ${resume.personalInfo.lastName} - Resume`);
    const body = encodeURIComponent('Please find my resume attached.');
    window.open(`mailto:?subject=${subject}&body=${body}`);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Export Resume</h2>
        <p className="text-gray-600 mb-6">Download or email your resume once you&apos;ve filled in your information.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* PDF Export */}
        <div className="bg-white border rounded-lg p-6">
          <div className="flex items-center mb-4">
            <div className={`p-2 rounded-lg mr-3 ${isResumeDataAvailable ? 'bg-red-100' : 'bg-gray-100'}`}>
              <FileText className={`w-6 h-6 ${isResumeDataAvailable ? 'text-red-600' : 'text-gray-400'}`} />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Export as PDF</h3>
              <p className="text-sm text-gray-600">Download a professional PDF version</p>
            </div>
          </div>
          <button
            onClick={handleExportPDF}
            disabled={isGenerating || !isResumeDataAvailable}
            className={`w-full flex items-center justify-center px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 transition-colors ${isResumeDataAvailable && !isGenerating
              ? 'bg-red-600 text-white hover:bg-red-700 focus:ring-red-500'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
          >
            {isGenerating ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Generating PDF...
              </>
            ) : (
              <>
                <Download className="w-4 h-4 mr-2" />
                {isResumeDataAvailable ? 'Download PDF' : 'Complete Resume First'}
              </>
            )}
          </button>
        </div>

        {/* Print Resume */}
        <div className="bg-white border rounded-lg p-6">
          <div className="flex items-center mb-4">
            <div className={`p-2 rounded-lg mr-3 ${isResumeDataAvailable ? 'bg-green-100' : 'bg-gray-100'}`}>
              <FileText className={`w-6 h-6 ${isResumeDataAvailable ? 'text-green-600' : 'text-gray-400'}`} />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Print Resume</h3>
              <p className="text-sm text-gray-600">Print or save as PDF using browser</p>
            </div>
          </div>
          <button
            onClick={handlePrintResume}
            disabled={!isResumeDataAvailable}
            className={`w-full flex items-center justify-center px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 transition-colors ${isResumeDataAvailable
              ? 'bg-green-600 text-white hover:bg-green-700 focus:ring-green-500'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
          >
            <FileText className="w-4 h-4 mr-2" />
            {isResumeDataAvailable ? 'Print Resume' : 'Complete Resume First'}
          </button>
        </div>

        {/* Email Resume */}
        <div className="bg-white border rounded-lg p-6">
          <div className="flex items-center mb-4">
            <div className={`p-2 rounded-lg mr-3 ${isResumeDataAvailable ? 'bg-purple-100' : 'bg-gray-100'}`}>
              <Mail className={`w-6 h-6 ${isResumeDataAvailable ? 'text-purple-600' : 'text-gray-400'}`} />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Email Resume</h3>
              <p className="text-sm text-gray-600">Open email client with resume details</p>
            </div>
          </div>
          <button
            onClick={handleEmailResume}
            disabled={!isResumeDataAvailable}
            className={`w-full flex items-center justify-center px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 transition-colors ${isResumeDataAvailable
              ? 'bg-purple-600 text-white hover:bg-purple-700 focus:ring-purple-500'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
          >
            <Mail className="w-4 h-4 mr-2" />
            {isResumeDataAvailable ? 'Email Resume' : 'Complete Resume First'}
          </button>
        </div>
      </div>

      {!isResumeDataAvailable && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h4 className="font-medium text-blue-900 mb-2">Complete Your Resume</h4>
          <p className="text-sm text-blue-700">
            Please fill in your personal information and add at least one section (experience, education, skills, projects, or certifications) to enable export and email options.
          </p>
        </div>
      )}

      {isResumeDataAvailable && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <h4 className="font-medium text-green-900 mb-2">Export Tips</h4>
          <ul className="text-sm text-green-700 space-y-1">
            <li>• PDF format is recommended for most job applications</li>
            <li>• Ensure your contact information is up to date before exporting</li>
            <li>• Consider customizing your resume for each job application</li>
            <li>• Email option will open your default email client with pre-filled subject</li>
          </ul>
        </div>
      )}
    </div>
  );
};
