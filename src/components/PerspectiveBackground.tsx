import React from 'react';

/**
 * Uses the exact uploaded 3D blue perspective grid background image.
 */
export const PerspectiveBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none bg-[#041225]">
      <img
        src="/assets/bg-grid.jpg"
        alt=""
        className="w-full h-full object-cover object-center block"
      />
    </div>
  );
};
