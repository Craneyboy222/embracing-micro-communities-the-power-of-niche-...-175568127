import React, { useState } from 'react';
import PropTypes from 'prop-types';

interface FileUploadProps {
  onUpload: (files: FileList) => void;
  accept?: string;
  className?: string;
}

const FileUpload: React.FC<FileUploadProps> = ({ onUpload, accept, className }) => {
  const [fileName, setFileName] = useState<string>('');

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      setFileName(event.target.files[0].name);
      onUpload(event.target.files);
    }
  };

  return (
    <div className={`file-upload-container ${className}`} aria-label="File Upload">
      <input
        type="file"
        accept={accept}
        onChange={handleFileChange}
        aria-describedby="file-upload"
      />
      <span id="file-upload">{fileName || "No file selected"}</span>
    </div>
  );
};

FileUpload.propTypes = {
  onUpload: PropTypes.func.isRequired,
  accept: PropTypes.string,
  className: PropTypes.string,
};

export default FileUpload;
