import React from 'react';

const ChampionIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 2.25L1.5 12l10.5 9.75L22.5 12 12 2.25Z" />
  </svg>
);

export default ChampionIcon;