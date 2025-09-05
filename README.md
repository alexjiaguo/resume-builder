# Resume Builder

A modern, single-page web application that generates tailored resumes and cover letters using AI. Users can input a job description and their work experience, and the application will generate personalized documents optimized for the target role.

## Features

- **Three-Step Workflow**: Simple, intuitive process guiding users through document generation
- **Job Description Input**: Paste job descriptions to tailor the generated documents
- **Experience Input**: Upload resume files or paste work experience directly
- **AI-Powered Generation**: Mock LLM integration for resume and cover letter generation
- **Document Display**: View generated documents with copy-to-clipboard functionality
- **n8n Workflow Export**: Download automation workflows for production use
- **Modern UI**: Clean, responsive design built with React and Tailwind CSS

## Technology Stack

- **Frontend**: React 18 with TypeScript
- **Build Tool**: Vite for fast development and building
- **Styling**: Tailwind CSS for modern, responsive design
- **File Handling**: Built-in file reader for resume uploads
- **Export**: JSON-based n8n workflow generation

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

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

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Usage

### Step 1: Job Description
- Paste the job description for the position you're applying to
- The application will analyze the requirements and keywords

### Step 2: Experience Input
- **Option A**: Upload your existing resume file (PDF, DOC, DOCX, or TXT)
- **Option B**: Paste your work experience, skills, and education directly

### Step 3: Generate Documents
- Click "Generate Resume & Cover Letter" to create tailored documents
- The application will analyze your experience against the job requirements

### Step 4: Review and Export
- Review the generated resume and cover letter
- Copy content to your clipboard
- Download the n8n workflow for automation

## Project Structure

```
src/
├── components/           # React components
│   ├── JobDescriptionInput.tsx
│   ├── ExperienceInput.tsx
│   ├── GenerateButton.tsx
│   ├── GeneratedDocuments.tsx
│   └── ExportButton.tsx
├── utils/               # Utility functions
│   ├── fileReader.ts    # File upload handling
│   ├── generate.ts      # Mock LLM generation logic
│   └── n8n.ts          # n8n workflow generation
├── App.tsx             # Main application component
├── main.tsx            # Application entry point
└── index.css           # Tailwind CSS imports
```

## Mock Implementation

The current version uses mock data for document generation. The `generate.ts` utility includes:

- Keyword extraction from job descriptions
- Experience analysis and formatting
- Resume structure generation
- Cover letter personalization
- Professional summary creation

## n8n Workflow

The exported n8n workflow includes:

- **Webhook Trigger**: Receives job description and experience
- **Input Processing**: Extracts and validates input data
- **LLM Integration**: Calls OpenAI GPT-4 for document generation
- **Response Formatting**: Structures the output for the frontend
- **Error Handling**: Manages failures gracefully

## Future Enhancements

### LLM Integration
- Replace mock generation with actual LLM API calls
- Support for multiple LLM providers (OpenAI, Anthropic, Google Gemini)
- Configurable model parameters

### File Processing
- PDF parsing with libraries like `pdf-parse`
- DOCX parsing with `mammoth` or similar
- Image-based resume parsing with OCR

### Advanced Features
- Multiple resume templates
- ATS optimization scoring
- Industry-specific customization
- Batch processing capabilities
- User accounts and document history

### UI/UX Improvements
- Drag-and-drop file upload
- Real-time preview
- Document templates
- Progress indicators for generation
- Mobile-responsive design enhancements

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For questions or support, please open an issue in the repository or contact the development team.
