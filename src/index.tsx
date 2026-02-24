import React from 'react';
import { Composition, registerRoot } from 'remotion';
import { HelloWorld } from './HelloWorld';
import { XiaoHongShuStyle } from './templates/XiaoHongShuStyle';
import { BusinessStyle } from './templates/BusinessStyle';
import { PriceTrendChart } from './templates/PriceTrendChart';
import { ProductVS } from './templates/ProductVS';
import { CyberpunkStyle } from './templates/CyberpunkStyle';
import { JapaneseMinimal } from './templates/JapaneseMinimal';
import { GamingStyle } from './templates/GamingStyle';
import { FilmTrailer } from './templates/FilmTrailer';
import { FontFixTutorial } from './templates/FontFixTutorial';

const composition = (id: string, component: React.FC) => (
  <Composition
    id={id}
    component={component}
    durationInFrames={150}
    fps={30}
    width={1920}
    height={1080}
  />
);

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {composition('HelloWorld', HelloWorld)}
      {composition('XiaoHongShu', XiaoHongShuStyle)}
      {composition('Business', BusinessStyle)}
      {composition('PriceTrend', PriceTrendChart)}
      {composition('ProductVS', ProductVS)}
      {composition('Cyberpunk', CyberpunkStyle)}
      {composition('Japanese', JapaneseMinimal)}
      {composition('Gaming', GamingStyle)}
      {composition('FilmTrailer', FilmTrailer)}
      <Composition
        id="FontFixTutorial"
        component={FontFixTutorial}
        durationInFrames={270}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};

registerRoot(RemotionRoot);
