import React from 'react';
import { useIsPhone } from '../hooks/useIsPhone';
import { HeroDesktop } from '../components/hero/HeroDesktop';
import { HeroMobile } from '../components/hero/HeroMobile';

export const Hero: React.FC = () => {
  const isPhone = useIsPhone();
  return isPhone ? <HeroMobile /> : <HeroDesktop />;
};
