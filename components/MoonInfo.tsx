
import React from 'react';

interface MoonInfoProps {
  phaseName: string;
  illumination: number;
}

export const MoonInfo: React.FC<MoonInfoProps> = ({ phaseName, illumination }) => {
  return (
    <div className="text-center">
      <h2 className="text-3xl font-bold text-white capitalize">{phaseName}</h2>
      <p className="text-slate-300 text-lg mt-1">
        {illumination.toFixed(1)}% Illuminated
      </p>
    </div>
  );
};
