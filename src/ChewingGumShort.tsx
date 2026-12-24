import React from 'react';
import { ThreeCanvas } from '@remotion/three';
import { AbsoluteFill, useVideoConfig } from 'remotion';
import { SceneDirector } from './scenes/SceneDirector';
import { TopOverlay } from './components/TopOverlay';
import { WordCaptions } from './components/WordCaptions';
import { SoundTrack } from './components/SoundTrack';

export const ChewingGumShort: React.FC = () => {
  const { width, height } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: '#1d1145', overflow: 'hidden' }}>
      <ThreeCanvas
        width={width}
        height={height}
        shadows={false}
        dpr={1}
        camera={{ fov: 46, near: 0.1, far: 90, position: [0, -0.2, 12.4] }}
        gl={{ antialias: false, powerPreference: 'high-performance' }}
      >
        <SceneDirector />
      </ThreeCanvas>

      <TopOverlay />
      <WordCaptions />
      <SoundTrack />
    </AbsoluteFill>
  );
};
