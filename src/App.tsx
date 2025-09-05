import React, { useState } from 'react';
import JobDescriptionInput from './components/JobDescriptionInput';
import ExperienceInput from './components/ExperienceInput';
import GenerateButton from './components/GenerateButton';
import GeneratedDocuments from './components/GeneratedDocuments';
import ExportButton from './components/ExportButton';

interface GeneratedContent {
  resume: string;
  coverLetter: string;
}

function App() {
  const [jobDescription, setJobDescription] = useState('');
  const [experience, setExperience] = useState('');
  const [generatedContent, setGeneratedContent] = useState<GeneratedContent | null>(null);
  const [currentStep, setCurrentStep] = useState(1);

  const handleJobDescriptionChange = (value: string) => {
    setJobDescription(value);
    if (value.trim() && currentStep === 1) {
      setCurrentStep(2);
    }
  };

  const handleExperienceChange = (value: string) => {
    setExperience(value);
    if (value.trim() && currentStep === 2) {
      setCurrentStep(3);
    }
  };

  const handleGenerate = async () => {
    if (!jobDescription.trim() || !experience.trim()) {
      alert('Please provide both job description and experience');
      return;
    }

    // Mock generation - in real implementation, this would call an LLM
    const mockResume = `# John Doe
Software Engineer

## Professional Summary
Experienced software engineer with 5+ years of experience in full-stack development, specializing in React, Node.js, and cloud technologies. Proven track record of delivering scalable applications and leading development teams.

## Technical Skills
- Frontend: React, TypeScript, Tailwind CSS, Next.js
- Backend: Node.js, Python, Express.js, FastAPI
- Database: PostgreSQL, MongoDB, Redis
- Cloud: AWS, Docker, Kubernetes
- Tools: Git, CI/CD, Agile methodologies

## Work Experience

### Senior Software Engineer | Tech Corp | 2021 - Present
- Led development of microservices architecture serving 1M+ users
- Implemented CI/CD pipelines reducing deployment time by 60%
- Mentored junior developers and conducted code reviews

### Software Engineer | StartupXYZ | 2019 - 2021
- Developed React-based dashboard improving user engagement by 40%
- Collaborated with cross-functional teams in Agile environment
- Optimized database queries resulting in 50% faster load times

## Education
Bachelor of Science in Computer Science | University of Technology | 2019`;

    const mockCoverLetter = `Dear Hiring Manager,

I am writing to express my strong interest in the Software Engineer position at your company. With over 5 years of experience in full-stack development and a passion for creating scalable, user-friendly applications, I am confident that I would be a valuable addition to your team.

Your job description highlights the need for expertise in React, Node.js, and cloud technologies - areas where I have extensive experience. In my current role as Senior Software Engineer at Tech Corp, I have successfully led the development of microservices architecture that serves over 1 million users, demonstrating my ability to work with large-scale systems.

My technical skills align perfectly with your requirements:
- Frontend development using React, TypeScript, and modern CSS frameworks
- Backend development with Node.js and Python
- Cloud infrastructure management with AWS
- Database design and optimization with PostgreSQL and MongoDB

What sets me apart is my commitment to continuous learning and my ability to mentor others. I have successfully mentored junior developers and implemented CI/CD pipelines that reduced deployment time by 60%. I am also experienced in Agile methodologies and have a track record of collaborating effectively with cross-functional teams.

I am excited about the opportunity to bring my technical expertise and collaborative spirit to your team. I would welcome the chance to discuss how my experience and passion for software development can contribute to your company's success.

Thank you for considering my application. I look forward to hearing from you.

Best regards,
John Doe`;

    setGeneratedContent({
      resume: mockResume,
      coverLetter: mockCoverLetter
    });
    setCurrentStep(4);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Resume Builder
          </h1>
          <p className="text-lg text-gray-600">
            Generate tailored resumes and cover letters using AI
          </p>
        </div>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-center space-x-4">
            {[1, 2, 3, 4].map((step) => (
              <div key={step} className="flex items-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    currentStep >= step
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-300 text-gray-600'
                  }`}
                >
                  {step}
                </div>
                {step < 4 && (
                  <div
                    className={`w-16 h-1 ${
                      currentStep > step ? 'bg-blue-600' : 'bg-gray-300'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-center mt-4 space-x-16">
            <span className="text-sm text-gray-600">Job Description</span>
            <span className="text-sm text-gray-600">Experience</span>
            <span className="text-sm text-gray-600">Generate</span>
            <span className="text-sm text-gray-600">Results</span>
          </div>
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          {currentStep === 1 && (
            <JobDescriptionInput
              value={jobDescription}
              onChange={handleJobDescriptionChange}
            />
          )}

          {currentStep === 2 && (
            <ExperienceInput
              value={experience}
              onChange={handleExperienceChange}
            />
          )}

          {currentStep === 3 && (
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Ready to Generate Your Documents
              </h2>
              <div className="mb-6">
                <p className="text-gray-600 mb-4">
                  We'll create a tailored resume and cover letter based on your job description and experience.
                </p>
                <GenerateButton onClick={handleGenerate} />
              </div>
            </div>
          )}

          {currentStep === 4 && generatedContent && (
            <GeneratedDocuments
              resume={generatedContent.resume}
              coverLetter={generatedContent.coverLetter}
              jobDescription={jobDescription}
              experience={experience}
            />
          )}
        </div>

        {/* Export Section */}
        {currentStep === 4 && (
          <div className="mt-8 text-center">
            <ExportButton
              jobDescription={jobDescription}
              experience={experience}
              generatedContent={generatedContent}
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
