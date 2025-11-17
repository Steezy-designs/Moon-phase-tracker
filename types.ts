export interface GroundingSource {
  uri: string;
  title: string;
}

export type MoonPhaseKey = 
  | 'new-moon'
  | 'waxing-crescent'
  | 'first-quarter'
  | 'waxing-gibbous'
  | 'full-moon'
  | 'waning-gibbous'
  | 'third-quarter'
  | 'waning-crescent';

export interface MoonPhaseData {
  phaseName: string;
  illumination: number;
  phaseKey: MoonPhaseKey;
  sources?: GroundingSource[];
}
