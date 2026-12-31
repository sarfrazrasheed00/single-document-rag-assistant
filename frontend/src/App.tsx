
import { useState } from 'react';
import Header from './components/Header/Header';
import DocumentUpload from './components/DocumentUpload/DocumentUpload';
import DocumentDetails from './components/DocumentDetails/DocumentDetails';
import RetrievedChunks from './components/RetrievedChunks/RetrievedChunks';
import type { RetrievedChunk } from './components/RetrievedChunks/RetrievedChunks';
import Chat from './components/Chat/Chat';
import './App.css';


const sampleChunks: RetrievedChunk[] = [
  {
    id: 1,
    content:
      'Supervised learning uses labeled training data to learn relationships between inputs and outputs.',
    source: 'Sample Machine Learning Notes.pdf',
    location: 'Page 8',
    score: 0.92,
  },
  {
    id: 2,
    content:
      'Unsupervised learning identifies hidden patterns and structures in datasets without predefined labels.',
    source: 'Sample Machine Learning Notes.pdf',
    location: 'Page 12',
    score: 0.87,
  },
  {
    id: 3,
    content:
      'Reinforcement learning involves an agent interacting with an environment and learning through rewards.',
    source: 'Sample Machine Learning Notes.pdf',
    location: 'Page 15',
    score: 0.84,
  },
];


function App() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  return (
    <div className="app">
      <Header />

      <DocumentUpload
        selectedFile={selectedFile}
        onFileSelect={setSelectedFile}
        onFileRemove={() => setSelectedFile(null)}
      />

      {selectedFile && (
        <DocumentDetails file={selectedFile} />
      )}

      <Chat
        key={`${selectedFile?.name ?? 'none'}-${selectedFile?.lastModified ?? 0}`}
        selectedFile={selectedFile}
      />

      {selectedFile && (
        <RetrievedChunks chunks={sampleChunks} />
      )}
    </div>
  );
}

export default App;
