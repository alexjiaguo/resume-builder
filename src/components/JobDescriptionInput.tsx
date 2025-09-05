import React from 'react';

interface JobDescriptionInputProps {
  value: string;
  onChange: (value: string) => void;
}

const JobDescriptionInput: React.FC<JobDescriptionInputProps> = ({ value, onChange }) => {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">
        Step 1: Paste Job Description
      </h2>
      <p className="text-gray-600 mb-6">
        Copy and paste the job description for the position you're applying to. This will help us tailor your resume and cover letter.
      </p>
      
      <div className="space-y-4">
        <label htmlFor="job-description" className="block text-sm font-medium text-gray-700">
          Job Description
        </label>
        <textarea
          id="job-description"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Paste the job description here..."
          className="w-full h-64 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
        />
        
        {value.trim() && (
          <div className="text-sm text-green-600">
            ✓ Job description added ({value.length} characters)
          </div>
        )}
      </div>
    </div>
  );
};

export default JobDescriptionInput;
