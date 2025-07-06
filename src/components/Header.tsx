
import React from 'react';
import { Camera, FileText } from 'lucide-react';

const Header = () => {
  return (
    <header className="text-center mb-8">
      <div className="flex items-center justify-center mb-4">
        <div className="relative">
          <Camera className="w-8 h-8 text-blue-600 mr-2" />
          <FileText className="w-6 h-6 text-blue-500 absolute -bottom-1 -right-1" />
        </div>
        <h1 className="text-4xl font-bold text-gray-900 ml-2">TextSnap</h1>
      </div>
      <p className="text-xl text-gray-600 font-medium">Snap it. Read it. Done.</p>
      <p className="text-gray-500 mt-2">Extract text from images instantly with OCR technology</p>
    </header>
  );
};

export default Header;
