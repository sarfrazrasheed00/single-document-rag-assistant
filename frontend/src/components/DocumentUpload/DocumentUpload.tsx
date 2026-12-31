
import { useRef, useState } from 'react';
import type { ChangeEvent, DragEvent } from 'react';
import './DocumentUpload.css';

interface DocumentUploadProps {
  selectedFile: File | null;
  onFileSelect: (file: File) => void;
  onFileRemove: () => void;
}

const acceptedExtensions = ['pdf', 'docx', 'pptx', 'txt', 'md'];

function DocumentUpload({
  selectedFile,
  onFileSelect,
  onFileRemove,
}: DocumentUploadProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState('');

  const validateFile = (file: File) => {
    const extension = file.name.split('.').pop()?.toLowerCase();

    if (!extension || !acceptedExtensions.includes(extension)) {
      setError('Unsupported file format. Please select PDF, DOCX, PPTX, TXT or MD.');
      return false;
    }

    if (file.size === 0) {
      setError('The selected file is empty.');
      return false;
    }

    setError('');
    return true;
  };

  const handleFile = (file: File) => {
    if (validateFile(file)) {
        onFileSelect(file);
    }
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (file) {
      handleFile(file);
    }

    event.target.value = '';
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);

    const files = event.dataTransfer.files;

    if (files.length > 1) {
      setError('Only one document can be uploaded at a time.');
      return;
    }

    if (files.length === 1) {
      handleFile(files[0]);
    }
  };

  const removeFile = () => {
    onFileRemove();
    setError('');
  };

  return (
    <section className="upload-section">
      <div className="upload-heading">
        <h1>Chat with your document</h1>
        <p>
          Upload a document and ask questions using
          Retrieval-Augmented Generation.
        </p>
      </div>

      <div
        className={`upload-card ${isDragging ? 'dragging' : ''}`}
        onDragOver={(event) => {
          event.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,.docx,.pptx,.txt,.md"
          className="file-input"
          onChange={handleFileChange}
        />

        {selectedFile ? (
          <>
            <div className="upload-icon">✓</div>

            <h2>Document selected</h2>

            <p className="selected-file-name">
              {selectedFile.name}
            </p>

            <span className="selected-file-size">
              {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
            </span>

            <button
              type="button"
              className="remove-button"
              onClick={removeFile}
            >
              Remove Document
            </button>
          </>
        ) : (
          <>
            <div className="upload-icon">↑</div>

            <h2>Upload your document</h2>

            <p>
              Drag and drop your file here, or browse
              from your computer.
            </p>

            <button
              type="button"
              className="upload-button"
              onClick={() => fileInputRef.current?.click()}
            >
              Choose File
            </button>

            <span className="upload-formats">
              Supported formats: PDF, DOCX, PPTX, TXT, MD
            </span>
          </>
        )}
      </div>

      {error && (
        <p className="upload-error" role="alert">
          {error}
        </p>
      )}
    </section>
  );
}

export default DocumentUpload;
