export const readFileContent = async (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    
    reader.onload = (e) => {
      const content = e.target?.result as string;
      resolve(content);
    };
    
    reader.onerror = () => {
      reject(new Error('Failed to read file'));
    };
    
    // Handle different file types
    if (file.type === 'text/plain' || file.name.endsWith('.txt')) {
      reader.readAsText(file);
    } else if (file.type === 'application/pdf') {
      // For PDF files, we'll need a PDF parser library in a real implementation
      // For now, we'll show a message that PDF parsing is not implemented
      reject(new Error('PDF parsing not implemented. Please use a text file or paste your content directly.'));
    } else if (file.type.includes('word') || file.name.endsWith('.doc') || file.name.endsWith('.docx')) {
      // For Word documents, we'll need a DOCX parser library in a real implementation
      reject(new Error('Word document parsing not implemented. Please use a text file or paste your content directly.'));
    } else {
      // Try to read as text for other file types
      reader.readAsText(file);
    }
  });
};
