
import { useState } from 'react';
import Header from './components/Header/Header';
import DocumentUpload from './components/DocumentUpload/DocumentUpload';
import DocumentDetails from './components/DocumentDetails/DocumentDetails';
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
    </div>
  );
}

export default App;
