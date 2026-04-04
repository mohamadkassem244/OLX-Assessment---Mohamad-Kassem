import React from 'react';
import Svg, { Path } from 'react-native-svg';

interface TabIconProps {
  name: string;
  color: string;
  size: number;
  focused?: boolean;
}

const PATHS: Record<string, string> = {
  HomeTab:
    'M12 3l9 8h-3v9h-5v-6h-2v6H6v-9H3l9-8z',
  MyAdsTab:
    'M3 3h18v2H3V3zm0 4h18v2H3V7zm0 4h12v2H3v-2zm0 4h18v2H3v-2zm0 4h12v2H3v-2z',
  SellTab:
    'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm5 11h-4v4h-2v-4H7v-2h4V7h2v4h4v2z',
  ChatTab:
    'M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z',
  AccountTab:
    'M12 12c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm0 2c-3.33 0-10 1.67-10 5v2h20v-2c0-3.33-6.67-5-10-5z',
};

export const TabIcon: React.FC<TabIconProps> = ({ name, color, size }) => {
  const d = PATHS[name] ?? PATHS.HomeTab;

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path d={d} fill={color} />
    </Svg>
  );
};
