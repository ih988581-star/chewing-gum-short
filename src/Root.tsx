import React from 'react';
import { Composition } from 'remotion';
import { ChewingGumShort } from './ChewingGumShort';
import { DURATION_IN_FRAMES, FPS, HEIGHT, WIDTH } from './data/script';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="ChewingGumShort"
      component={ChewingGumShort}
      durationInFrames={DURATION_IN_FRAMES}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
    />
  );
};
