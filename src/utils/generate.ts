export interface GenerationInput {
  jobDescription: string;
  experience: string;
}

export interface GenerationOutput {
  resume: string;
  coverLetter: string;
}

// Mock LLM generation function
// In a real implementation, this would call an actual LLM API like OpenAI, Anthropic, or Google Gemini
export const generateDocuments = async (input: GenerationInput): Promise<GenerationOutput> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  // Extract key information from job description
  const jobKeywords = extractKeywords(input.jobDescription);
  const jobRequirements = extractRequirements(input.jobDescription);
  
  // Generate tailored resume
  const resume = generateTailoredResume(input.experience, jobKeywords, jobRequirements);
  
  // Generate personalized cover letter
  const coverLetter = generatePersonalizedCoverLetter(input.experience, input.jobDescription, jobKeywords);
  
  return {
    resume,
    coverLetter
  };
};

const extractKeywords = (jobDescription: string): string[] => {
  const commonTechKeywords = [
    'React', 'Angular', 'Vue', 'JavaScript', 'TypeScript', 'Node.js', 'Python', 'Java',
    'AWS', 'Azure', 'Docker', 'Kubernetes', 'SQL', 'MongoDB', 'PostgreSQL', 'Redis',
    'Git', 'CI/CD', 'Agile', 'Scrum', 'Machine Learning', 'AI', 'Data Science',
    'Frontend', 'Backend', 'Full-stack', 'DevOps', 'Cloud', 'Microservices'
  ];
  
  return commonTechKeywords.filter(keyword => 
    jobDescription.toLowerCase().includes(keyword.toLowerCase())
  );
};

const extractRequirements = (jobDescription: string): string[] => {
  const requirements: string[] = [];
  const lines = jobDescription.split('\n');
  
  for (const line of lines) {
    if (line.toLowerCase().includes('required') || 
        line.toLowerCase().includes('must have') ||
        line.toLowerCase().includes('minimum')) {
      requirements.push(line.trim());
    }
  }
  
  return requirements;
};

const generateTailoredResume = (experience: string, keywords: string[], requirements: string[]): string => {
  // This is a simplified mock implementation
  // In reality, this would use an LLM to analyze and restructure the experience
  
  const baseResume = `# Professional Resume

## Professional Summary
${generateProfessionalSummary(experience, keywords)}

## Technical Skills
${generateTechnicalSkills(experience, keywords)}

## Work Experience
${formatWorkExperience(experience)}

## Education
${extractEducation(experience)}

## Additional Information
${generateAdditionalInfo(experience, keywords)}`;

  return baseResume;
};

const generatePersonalizedCoverLetter = (experience: string, jobDescription: string, keywords: string[]): string => {
  const companyName = extractCompanyName(jobDescription);
  const positionTitle = extractPositionTitle(jobDescription);
  
  return `Dear Hiring Manager,

I am writing to express my strong interest in the ${positionTitle} position${companyName ? ` at ${companyName}` : ''}. With my extensive experience in ${keywords.slice(0, 3).join(', ')} and proven track record of delivering high-quality solutions, I am confident that I would be a valuable addition to your team.

Your job description highlights the need for expertise in ${keywords.slice(0, 5).join(', ')} - areas where I have significant experience. In my previous roles, I have successfully implemented solutions using these technologies and have consistently delivered results that exceeded expectations.

My technical background includes:
${keywords.map(keyword => `• ${keyword}`).join('\n')}

What sets me apart is my ability to ${generateUniqueValueProposition(experience, keywords)}. I am passionate about continuous learning and staying current with the latest technologies and best practices in the industry.

I am excited about the opportunity to bring my technical expertise and collaborative spirit to your team. I would welcome the chance to discuss how my experience and passion for ${keywords[0] || 'software development'} can contribute to your company's success.

Thank you for considering my application. I look forward to hearing from you.

Best regards,
[Your Name]`;
};

const generateProfessionalSummary = (experience: string, keywords: string[]): string => {
  const years = extractYearsOfExperience(experience);
  const topKeywords = keywords.slice(0, 3).join(', ');
  
  return `Experienced professional with ${years} years of experience in ${topKeywords}. Proven track record of delivering scalable solutions and leading development teams. Strong background in full-stack development with expertise in modern technologies and agile methodologies.`;
};

const generateTechnicalSkills = (experience: string, keywords: string[]): string => {
  const skills = keywords.map(keyword => `• ${keyword}`).join('\n');
  return skills || '• Technical skills will be extracted from your experience';
};

const formatWorkExperience = (experience: string): string => {
  // Simple formatting - in reality, this would be much more sophisticated
  return experience.split('\n').map(line => line.trim()).filter(line => line.length > 0).join('\n');
};

const extractEducation = (experience: string): string => {
  // Look for education-related keywords
  if (experience.toLowerCase().includes('bachelor') || experience.toLowerCase().includes('master') || experience.toLowerCase().includes('degree')) {
    return 'Education information found in your experience';
  }
  return 'Education information not found - please add your educational background';
};

const generateAdditionalInfo = (experience: string, keywords: string[]): string => {
  return `• Strong problem-solving and analytical skills
• Excellent communication and teamwork abilities
• Passionate about continuous learning and professional development
• Experience with modern development practices and methodologies`;
};

const extractCompanyName = (jobDescription: string): string => {
  // Simple extraction - look for common company indicators
  const lines = jobDescription.split('\n');
  for (const line of lines) {
    if (line.toLowerCase().includes('company:') || line.toLowerCase().includes('at ')) {
      return line.split(':')[1]?.trim() || line.split('at ')[1]?.trim() || '';
    }
  }
  return '';
};

const extractPositionTitle = (jobDescription: string): string => {
  const lines = jobDescription.split('\n');
  for (const line of lines) {
    if (line.toLowerCase().includes('position:') || line.toLowerCase().includes('title:')) {
      return line.split(':')[1]?.trim() || '';
    }
  }
  return 'Software Engineer'; // Default fallback
};

const extractYearsOfExperience = (experience: string): string => {
  // Look for years of experience patterns
  const yearMatch = experience.match(/(\d+)\+?\s*years?/i);
  if (yearMatch) {
    return yearMatch[1];
  }
  return '5+'; // Default fallback
};

const generateUniqueValueProposition = (experience: string, keywords: string[]): string => {
  return 'combine technical expertise with business acumen to deliver solutions that drive real value';
};
