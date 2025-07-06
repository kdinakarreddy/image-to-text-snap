
import React from 'react';
import { Camera, FileText } from 'lucide-react';

const Header = () => {
  return (
    <header className="text-center mb-12 animate-fade-in">
      <div className="flex items-center justify-center mb-6">
        <div className="relative">
          <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center shadow-lg">
            <Camera className="w-8 h-8 text-white" />
          </div>
          <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-mint-green rounded-full flex items-center justify-center shadow-md">
            <FileText className="w-4 h-4 text-white" />
          </div>
        </div>
        <div className="ml-4">
          <h1 className="text-5xl font-bold font-poppins text-gradient">
            TextSnap
          </h1>
        </div>
      </div>
      <p className="text-2xl font-medium text-primary dark:text-accent mb-2">
        Snap it. Read it. Done.
      </p>
      <p className="text-lg text-muted-foreground">
        Extract text from images instantly with advanced OCR technology
      </p>
    </header>
  );
};

export default Header;
