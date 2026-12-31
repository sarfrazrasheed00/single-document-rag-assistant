
import { useState } from 'react';
import Header from './components/Header/Header';
import DocumentUpload from './components/DocumentUpload/DocumentUpload';
import DocumentDetails from './components/DocumentDetails/DocumentDetails';
import Chat from './components/Chat/Chat';
import './App.css';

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
    </div>
  );
}

export default App;
