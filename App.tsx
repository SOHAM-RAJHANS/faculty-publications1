
import React, { useState, useCallback } from 'react';
import { Faculty } from './types';
import Header from './components/Header';
import FileUpload from './components/FileUpload';
import FacultyList from './components/FacultyList';
import PublicationView from './components/PublicationView';
import { AnimatePresence, motion } from 'framer-motion';

const App: React.FC = () => {
  const [facultyList, setFacultyList] = useState<Faculty[]>([]);
  const [selectedFaculty, setSelectedFaculty] = useState<Faculty | null>(null);

  const handleFileUpload = useCallback((faculties: Faculty[]) => {
    setFacultyList(faculties);
    setSelectedFaculty(null); 
  }, []);

  const handleSelectFaculty = useCallback((faculty: Faculty) => {
    setSelectedFaculty(faculty);
  }, []);
  
  const handleClear = useCallback(() => {
    setFacultyList([]);
    setSelectedFaculty(null);
  }, []);

  return (
    <div className="min-h-screen bg-secondary/50 dark:bg-secondary/20">
      <Header />
      <main className="container mx-auto p-4 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-4 xl:col-span-3"
          >
            {facultyList.length === 0 ? (
              <FileUpload onFileUpload={handleFileUpload} />
            ) : (
              <FacultyList
                faculties={facultyList}
                selectedFaculty={selectedFaculty}
                onSelectFaculty={handleSelectFaculty}
                onClear={handleClear}
              />
            )}
          </motion.div>

          <div className="lg:col-span-8 xl:col-span-9">
            <AnimatePresence mode="wait">
              {selectedFaculty ? (
                <motion.div
                  key={selectedFaculty.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                >
                  <PublicationView faculty={selectedFaculty} />
                </motion.div>
              ) : (
                 <motion.div
                  key="welcome"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                 >
                    <div className="flex flex-col items-center justify-center h-full min-h-[400px] bg-card border border-border rounded-lg p-8 text-center shadow-md">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mb-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 12h6m-1-5h.01" />
                        </svg>
                        <h2 className="text-2xl font-bold text-foreground">Welcome to Faculty Publications Summary</h2>
                        <p className="mt-2 text-muted-foreground">
                            {facultyList.length > 0
                            ? 'Select a faculty member from the list to view their publication summary.'
                            : 'Upload an Excel (.xlsx) or CSV file with faculty names to get started.'}
                        </p>
                    </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
