import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import * as XLSX from 'xlsx';
import { Faculty } from '../types';

interface FileUploadProps {
  onFileUpload: (faculties: Faculty[]) => void;
}

const FileUpload: React.FC<FileUploadProps> = ({ onFileUpload }) => {
  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    const reader = new FileReader();

    reader.onload = (event: ProgressEvent<FileReader>) => {
      const binaryStr = event.target?.result;
      if (binaryStr) {
        const workbook = XLSX.read(binaryStr, { type: 'binary' });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        const json = XLSX.utils.sheet_to_json<any>(worksheet);

        const facultySheet = workbook.Sheets['Faculty'];
        const publicationsSheet = workbook.Sheets['Publications'];

        if (!facultySheet || !publicationsSheet) {
          // Handle error: sheets not found
          console.error("Required sheets 'Faculty' and 'Publications' not found in the workbook.");
          return;
        }

        const facultyJson = XLSX.utils.sheet_to_json<any>(facultySheet);
        const publicationsJson = XLSX.utils.sheet_to_json<any>(publicationsSheet);

        const facultyMap: Map<string, Faculty> = new Map();

        facultyJson.forEach((row: any, index: number) => {
          const name = row['Faculty Name'] || row['name'];
          if (name) {
            const id = `faculty-${index + 1}`;
            facultyMap.set(name, { id, name, publications: [] });
          }
        });

        publicationsJson.forEach((row: any) => {
          const facultyName = row['Faculty Name'];
          const faculty = facultyMap.get(facultyName);
          if (faculty) {
            faculty.publications.push({
              id: `pub-${Math.random().toString(36).substr(2, 9)}`,
              title: row['Title'],
              authors: (row['Authors'] || '').split(',').map((s: string) => s.trim()),
              venue: row['Venue'],
              year: row['Year'],
              doi: row['DOI'],
              url: row['URL'],
              type: row['Type'],
            });
          }
        });

        onFileUpload(Array.from(facultyMap.values()));
      }
    };

    reader.readAsBinaryString(file);
  }, [onFileUpload]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
      'text/csv': ['.csv'],
    }
  });

  return (
    <div
      {...getRootProps()}
      className={`p-8 border-2 border-dashed rounded-lg text-center cursor-pointer transition-colors
        ${isDragActive ? 'border-primary bg-primary/10' : 'border-border hover:border-primary/50'}`}
    >
      <input {...getInputProps()} />
      {isDragActive ? (
        <p className="text-primary">Drop the files here ...</p>
      ) : (
        <div>
          <p className="text-foreground">Drag 'n' drop some files here, or click to select files</p>
          <p className="text-sm text-muted-foreground">.xlsx or .csv files only</p>
        </div>
      )}
    </div>
  );
};

export default FileUpload;
