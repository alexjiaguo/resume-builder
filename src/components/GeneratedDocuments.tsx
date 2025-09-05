import React, { useState } from 'react';

interface GeneratedDocumentsProps {
  resume: string;
  coverLetter: string;
  jobDescription: string;
  experience: string;
}

const GeneratedDocuments: React.FC<GeneratedDocumentsProps> = ({
  resume,
  coverLetter,
  jobDescription,
  experience
}) => {
  const [activeTab, setActiveTab] = useState<'resume' | 'coverLetter'>('resume');
  const [copied, setCopied] = useState<'resume' | 'coverLetter' | null>(null);

  const copyToClipboard = async (text: string, type: 'resume' | 'coverLetter') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(type);
      setTimeout(() => setCopied(null), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">
        Generated Documents
      </h2>
      
      {/* Tab Navigation */}
      <div className="border-b border-gray-200 mb-6">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setActiveTab('resume')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'resume'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Resume
          </button>
          <button
            onClick={() => setActiveTab('coverLetter')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'coverLetter'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Cover Letter
          </button>
        </nav>
      </div>

      {/* Document Content */}
      <div className="bg-gray-50 rounded-lg p-6 mb-4">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-gray-900">
            {activeTab === 'resume' ? 'Tailored Resume' : 'Personalized Cover Letter'}
          </h3>
          <button
            onClick={() => copyToClipboard(activeTab === 'resume' ? resume : coverLetter, activeTab)}
            className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            {copied === activeTab ? (
              <>
                <svg className="w-4 h-4 mr-1 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
                Copied!
              </>
            ) : (
              <>
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                Copy to Clipboard
              </>
            )}
          </button>
        </div>
        
        <div className="bg-white rounded border p-4 max-h-96 overflow-y-auto">
          <pre className="whitespace-pre-wrap text-sm text-gray-800 font-mono">
            {activeTab === 'resume' ? resume : coverLetter}
          </pre>
        </div>
      </div>

      {/* Input Summary */}
      <div className="bg-blue-50 rounded-lg p-4">
        <h4 className="text-sm font-medium text-blue-900 mb-2">Based on your input:</h4>
        <div className="text-sm text-blue-800">
          <p><strong>Job Description:</strong> {jobDescription.length} characters</p>
          <p><strong>Experience:</strong> {experience.length} characters</p>
        </div>
      </div>
    </div>
  );
};

export default GeneratedDocuments;
