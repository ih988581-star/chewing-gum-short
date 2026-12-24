import React from 'react';
import { Audio, Sequence, staticFile } from 'remotion';
import manifest from '../data/audio_manifest.json';
import { SCENE_SEGMENTS } from '../data/script';

const generatedSet = new Set<string>(manifest.voiceoverScenes ?? []);

export const SoundTrack: React.FC = () => {
  return (
    <>
      {/* Funny cartoon BGM kept gently BELOW the energetic voiceover */}
      <Audio src={staticFile('audio/bgm.wav')} volume={0.14} />

      {/* Energetic Hindi voiceover per scene (with suspense pause before reveal!) */}
      {SCENE_SEGMENTS.map((seg) => {
        if (!generatedSet.has(seg.id)) return null;
        const startOffset = seg.id === 'reveal' ? seg.startFrame + 10 : seg.startFrame;
        const dur = Math.max(20, seg.endFrame - startOffset);
        return (
          <Sequence key={`vo-${seg.id}`} from={startOffset} durationInFrames={dur}>
            <Audio src={staticFile(`audio/voiceover_${seg.id}.mp3`)} volume={1.0} />
          </Sequence>
        );
      })}

      {/* 1. Hook: pop + gulp when boy swallows gum */}
      <Sequence from={0} durationInFrames={12}>
        <Audio src={staticFile('audio/sfx_pop.wav')} volume={0.55} />
      </Sequence>
      <Sequence from={24} durationInFrames={18}>
        <Audio src={staticFile('audio/sfx_gulp.wav')} volume={0.9} />
      </Sequence>

      {/* 2. Whoosh into mouth & throat */}
      <Sequence from={56} durationInFrames={16}>
        <Audio src={staticFile('audio/sfx_whoosh.wav')} volume={0.68} />
      </Sequence>
      <Sequence from={138} durationInFrames={16}>
        <Audio src={staticFile('audio/sfx_whoosh.wav')} volume={0.68} />
      </Sequence>

      {/* 3. Stomach splash ("chhapaak")! */}
      <Sequence from={235} durationInFrames={24}>
        <Audio src={staticFile('audio/sfx_splash.wav')} volume={0.92} />
      </Sequence>
      <Sequence from={268} durationInFrames={76}>
        <Audio src={staticFile('audio/sfx_bubbles.wav')} volume={0.48} />
      </Sequence>

      {/* 4. Acid fight: continuous bubbling + rubber boings! */}
      <Sequence from={355} durationInFrames={76}>
        <Audio src={staticFile('audio/sfx_bubbles.wav')} volume={0.55} />
      </Sequence>
      <Sequence from={428} durationInFrames={64}>
        <Audio src={staticFile('audio/sfx_bubbles.wav')} volume={0.52} />
      </Sequence>
      <Sequence from={372} durationInFrames={16}>
        <Audio src={staticFile('audio/sfx_boing.wav')} volume={0.65} />
      </Sequence>
      <Sequence from={420} durationInFrames={16}>
        <Audio src={staticFile('audio/sfx_boing.wav')} volume={0.65} />
      </Sequence>
      <Sequence from={462} durationInFrames={16}>
        <Audio src={staticFile('audio/sfx_boing.wav')} volume={0.65} />
      </Sequence>

      {/* 5. 7 SAAL clock ticks */}
      {[498, 520, 542, 562, 578].map((f) => (
        <Sequence key={`tick-${f}`} from={f} durationInFrames={8}>
          <Audio src={staticFile('audio/sfx_tick.wav')} volume={0.55} />
        </Sequence>
      ))}

      {/* 6. Reveal: confetti boom + happy ding! */}
      <Sequence from={587} durationInFrames={24}>
        <Audio src={staticFile('audio/sfx_explosion.wav')} volume={0.82} />
      </Sequence>
      <Sequence from={596} durationInFrames={28}>
        <Audio src={staticFile('audio/sfx_ding.wav')} volume={0.78} />
      </Sequence>

      {/* 7. Loop transition whoosh + crisp ending POP! */}
      <Sequence from={738} durationInFrames={16}>
        <Audio src={staticFile('audio/sfx_whoosh.wav')} volume={0.62} />
      </Sequence>
      <Sequence from={826} durationInFrames={14}>
        <Audio src={staticFile('audio/sfx_pop.wav')} volume={0.82} />
      </Sequence>
    </>
  );
};
