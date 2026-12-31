
import './DocumentDetails.css';

interface DocumentDetailsProps {
  file: File;
}

function DocumentDetails({ file }: DocumentDetailsProps) {
  const extension = file.name.split('.').pop()?.toUpperCase() ?? 'Unknown';

  const fileSize = (file.size / (1024 * 1024)).toFixed(2);

  return (
    <section className="document-details">
      <div className="details-header">
        <h2>Active Document</h2>
        <span className="details-status">Selected</span>
      </div>

      <div className="details-content">
        <div className="details-file-icon">
          {extension}
        </div>

        <div className="details-file-info">
          <h3>{file.name}</h3>
          <p>Ready for processing</p>
        </div>
      </div>

      <div className="details-metadata">
        <div>
          <span>File Format</span>
          <strong>{extension}</strong>
        </div>

        <div>
          <span>File Size</span>
          <strong>{fileSize} MB</strong>
        </div>

        <div>
          <span>Last Modified</span>
          <strong>
            {new Date(file.lastModified).toLocaleDateString()}
          </strong>
        </div>

        <div>
          <span>Processing Status</span>
          <strong>Not processed</strong>
        </div>
      </div>
    </section>
  );
}

export default DocumentDetails;
