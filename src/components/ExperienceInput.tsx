import React, { useRef } from 'react';
import { readFileContent } from '../utils/fileReader';

interface ExperienceInputProps {
  value: string;
  onChange: (value: string) => void;
}

const ExperienceInput: React.FC<ExperienceInputProps> = ({ value, onChange }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      try {
        const content = await readFileContent(file);
        onChange(content);
      } catch (error) {
        alert('Error reading file. Please try again.');
        console.error('File reading error:', error);
      }
    }
  };

  const handlePasteClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">
        Step 2: Provide Your Experience
      </h2>
      <p className="text-gray-600 mb-6">
        You can either paste your work experience directly or upload your existing resume file.
      </p>
      
      <div className="space-y-6">
        {/* File Upload Option */}
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors">
          <div className="mb-4">
            <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48">
              <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div className="text-sm text-gray-600">
            <label htmlFor="file-upload" className="relative cursor-pointer">
              <span className="font-medium text-blue-600 hover:text-blue-500">
                Upload your resume file
              </span>
              <input
                ref={fileInputRef}
                id="file-upload"
                name="file-upload"
                type="file"
                accept=".pdf,.doc,.docx,.txt"
                className="sr-only"
                onChange={handleFileUpload}
              />
            </label>
            <p className="pl-1">or drag and drop</p>
          </div>
          <p className="text-xs text-gray-500 mt-2">
            PDF, DOC, DOCX, or TXT files up to 10MB
          </p>
        </div>

        {/* Divider */}
        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-300" />
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-white text-gray-500">or</span>
          </div>
        </div>

        {/* Text Input Option */}
        <div>
          <label htmlFor="experience" className="block text-sm font-medium text-gray-700 mb-2">
            Paste your work experience
          </label>
          <textarea
            id="experience"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Paste your work experience, skills, education, and other relevant information here..."
            className="w-full h-64 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
          />
        </div>
        
        {value.trim() && (
          <div className="text-sm text-green-600">
            ✓ Experience information added ({value.length} characters)
          </div>
        )}
      </div>
    </div>
  );
};

export default ExperienceInput;
