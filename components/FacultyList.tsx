import React from 'react';
import { Faculty } from '../types';

interface FacultyListProps {
  faculties: Faculty[];
  selectedFaculty: Faculty | null;
  onSelectFaculty: (faculty: Faculty) => void;
  onClear: () => void;
}

const FacultyList: React.FC<FacultyListProps> = ({
  faculties,
  selectedFaculty,
  onSelectFaculty,
  onClear,
}) => {
  return (
    <div className="bg-card border border-border rounded-lg shadow-md">
      <div className="p-4 border-b border-border flex justify-between items-center">
        <h2 className="text-lg font-semibold text-foreground">Faculty List</h2>
        <button
          onClick={onClear}
          className="px-3 py-1 text-sm rounded-md bg-destructive text-destructive-foreground hover:bg-destructive/80"
        >
          Clear
        </button>
      </div>
      <ul className="divide-y divide-border">
        {faculties.map((faculty) => (
          <li
            key={faculty.id}
            onClick={() => onSelectFaculty(faculty)}
            className={`p-4 cursor-pointer transition-colors ${
              selectedFaculty?.id === faculty.id
                ? 'bg-primary/10 text-primary-foreground'
                : 'hover:bg-muted/50'
            }`}
          >
            {faculty.name}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default FacultyList;
