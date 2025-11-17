
import React from 'react';
import type { MoonPhaseKey } from '../types';
import * as MoonIcons from './icons/MoonIcons';

interface MoonDisplayProps {
  phaseKey: MoonPhaseKey;
}

const moonComponentMap: Record<MoonPhaseKey, React.FC> = {
  'new-moon': MoonIcons.NewMoon,
  'waxing-crescent': MoonIcons.WaxingCrescent,
  'first-quarter': MoonIcons.FirstQuarter,
  'waxing-gibbous': MoonIcons.WaxingGibbous,
  'full-moon': MoonIcons.FullMoon,
  'waning-gibbous': MoonIcons.WaningGibbous,
  'third-quarter': MoonIcons.ThirdQuarter,
  'waning-crescent': MoonIcons.WaningCrescent,
};

export const MoonDisplay: React.FC<MoonDisplayProps> = ({ phaseKey }) => {
  const MoonComponent = moonComponentMap[phaseKey] || MoonIcons.NewMoon;

  return (
    <div className="w-48 h-48 sm:w-64 sm:h-64 mb-6">
      <MoonComponent />
    </div>
  );
};
