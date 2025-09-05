import React from 'react';
import { generateN8nWorkflow } from '../utils/n8n';

interface GeneratedContent {
  resume: string;
  coverLetter: string;
}

interface ExportButtonProps {
  jobDescription: string;
  experience: string;
  generatedContent: GeneratedContent | null;
}

const ExportButton: React.FC<ExportButtonProps> = ({
  jobDescription,
  experience,
  generatedContent
}) => {
  const handleExport = () => {
    if (!generatedContent) {
      alert('No generated content to export');
      return;
    }

    try {
      const workflow = generateN8nWorkflow({
        jobDescription,
        experience,
        generatedResume: generatedContent.resume,
        generatedCoverLetter: generatedContent.coverLetter
      });

      // Create and download the workflow file
      const blob = new Blob([JSON.stringify(workflow, null, 2)], {
        type: 'application/json'
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'resume-builder-workflow.json';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Error generating workflow:', error);
      alert('Error generating workflow file');
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        Export n8n Workflow
      </h3>
      <p className="text-gray-600 mb-4">
        Download an n8n workflow that automates the resume and cover letter generation process.
        This workflow can be imported into your n8n instance for automation.
      </p>
      
      <button
        onClick={handleExport}
        className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-colors duration-200"
      >
        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        Download n8n Workflow
      </button>
      
      <div className="mt-4 text-sm text-gray-500">
        <p>The workflow includes:</p>
        <ul className="list-disc list-inside mt-2 space-y-1">
          <li>Input nodes for job description and experience</li>
          <li>LLM integration for document generation</li>
          <li>Output formatting for resume and cover letter</li>
          <li>Error handling and validation</li>
        </ul>
      </div>
    </div>
  );
};

export default ExportButton;
