# Resume Builder

A modern, responsive resume builder built with Next.js, TypeScript, and Tailwind CSS. Create professional resumes with an intuitive interface and export them in multiple formats.

## Features

- **Modern UI**: Clean, responsive design with Tailwind CSS
- **TypeScript**: Full type safety throughout the application
- **Multiple Templates**: Choose from professional, modern, creative, and minimal templates
- **Comprehensive Sections**: 
  - Personal Information
  - Work Experience
  - Education
  - Skills (with proficiency levels)
  - Projects
  - Certifications
  - Languages
- **Export Options**:
  - PDF download
  - Shareable links
  - Print functionality
  - Email integration
- **Real-time Preview**: See your resume as you build it
- **ATS-Friendly**: Templates optimized for Applicant Tracking Systems

## Tech Stack

- **Frontend**: Next.js 15, React 18, TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Forms**: React Hook Form with validation
- **PDF Generation**: jsPDF and html2canvas
- **UUID Generation**: uuid

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd resume-builder
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/                    # Next.js app directory
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── forms/            # Form components for each section
│   │   ├── PersonalInfoForm.tsx
│   │   ├── ExperienceForm.tsx
│   │   ├── EducationForm.tsx
│   │   ├── SkillsForm.tsx
│   │   ├── ProjectsForm.tsx
│   │   ├── CertificationsForm.tsx
│   │   └── LanguagesForm.tsx
│   ├── ResumeBuilder.tsx  # Main builder component
│   ├── ResumePreview.tsx  # Resume preview component
│   ├── TemplateSelector.tsx # Template selection
│   └── ExportOptions.tsx  # Export functionality
├── types/                 # TypeScript type definitions
│   └── resume.ts         # Resume data types
└── lib/                  # Utility functions
```

## Usage

1. **Personal Information**: Start by filling out your basic contact information and professional summary.

2. **Work Experience**: Add your work history with detailed descriptions and achievements.

3. **Education**: Include your educational background and any relevant achievements.

4. **Skills**: Add your technical and soft skills with proficiency levels.

5. **Projects**: Showcase your personal and professional projects.

6. **Certifications**: List any professional certifications or licenses.

7. **Languages**: Add languages you speak with proficiency levels.

8. **Templates**: Choose from various professional templates.

9. **Preview**: Review your resume before exporting.

10. **Export**: Download as PDF, share via link, or print.

## Customization

### Adding New Templates

1. Create a new template object in `src/components/TemplateSelector.tsx`
2. Add the template logic to `src/components/ResumePreview.tsx`
3. Update the template selection interface

### Adding New Sections

1. Define the type in `src/types/resume.ts`
2. Create a form component in `src/components/forms/`
3. Add the section to the main `ResumeBuilder` component
4. Update the preview component to display the new section

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Inspired by [Reactive Resume](https://www.npmjs.com/package/reactive-resume)
- Built with [Next.js](https://nextjs.org/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Icons by [Lucide](https://lucide.dev/)