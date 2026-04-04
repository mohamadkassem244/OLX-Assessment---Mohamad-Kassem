import React from 'react';
import Svg, { Path } from 'react-native-svg';

interface TabIconProps {
  name: string;
  color: string;
  size: number;
  focused?: boolean;
}

// Each icon has a filled (selected) and outline (unselected) variant.
// Outline paths with two sub-paths use fillRule "evenodd" to cut out the interior.
const ICONS: Record<string, { filled: string; outline: string; evenodd?: boolean }> = {
  HomeTab: {
    filled: 'M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z',
    outline: 'M12 3L2 12h3v8h6v-6h2v6h6v-8h3L12 3zm0 2.69l5 4.5V18h-2v-6H9v6H7v-7.81l5-4.5z',
    evenodd: true,
  },
  ChatTab: {
    filled: 'M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z',
    outline: 'M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H5.17L4 17.17V4h16v12z',
    evenodd: true,
  },
  MyAdsTab: {
    filled: 'M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z',
    outline: 'M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z',
  },
  AccountTab: {
    filled:
      'M12 12c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm0 2c-3.33 0-10 1.67-10 5v2h20v-2c0-3.33-6.67-5-10-5z',
    outline:
      'M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0-6c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm0 8c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4zm-6 4c.22-.72 3.31-2 6-2 2.7 0 5.8 1.29 6 2H6z',
    evenodd: true,
  },
};

export const TabIcon: React.FC<TabIconProps> = ({ name, color, size, focused = false }) => {
  const icon = ICONS[name] ?? ICONS.HomeTab;
  const d = focused ? icon.filled : icon.outline;
  const fillRule: 'evenodd' | 'nonzero' = !focused && icon.evenodd ? 'evenodd' : 'nonzero';

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path d={d} fill={color} fillRule={fillRule} />
    </Svg>
  );
};
