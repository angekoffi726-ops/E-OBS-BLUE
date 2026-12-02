import React from 'react';

interface ObservateursLogoProps {
  size?: number;
  className?: string;
}

export const ObservateursLogo: React.FC<ObservateursLogoProps> = ({
  size = 42,
  className = '',
}) => {
  return (
    <div
      style={{ width: size, height: size }}
      className={`rounded-full overflow-hidden shrink-0 flex items-center justify-center bg-white shadow-sm ring-1 ring-[#DFD6C5] ${className}`}
    >
      <img
        src="/assets/aistudio/image_4c36a598.png"
        alt="Logo officiel des Observateurs Bleus"
        className="w-full h-full object-contain block"
      />
    </div>
  );
};
