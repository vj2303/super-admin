import React from 'react';

const Navbar = () => {
  return (
    <nav className="absolute top-0 left-0 right-0 z-10 flex justify-between items-center p-4 text-white">
      <div className="text-2xl font-bold">
        StumblI
      </div>
      <div className="text-sm">
        14:29 GMT+5:30 Share ↗
      </div>
    </nav>
  );
};

export default Navbar;