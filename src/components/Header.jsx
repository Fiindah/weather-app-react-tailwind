import React from 'react';

const Header = () => {
  return (
    <div className="flex justify-between items-center mb-12 max-w-5xl mx-auto">
      <div className="flex items-center gap-2">
        <div className="bg-orange-500 w-8 h-8 rounded-full flex items-center justify-center shadow-[0_0_15px_rgba(249,115,22,0.4)]">
          <span className="text-xl">☀</span>
        </div>
        <h1 className="text-xl font-semibold tracking-tight">Weather Now</h1>
      </div>    
      </div>
  );
};

export default Header;