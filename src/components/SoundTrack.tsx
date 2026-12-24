import React from 'react';
import { Audio, Sequence, staticFile } from 'remotion';
import manifest from '../data/audio_manifest.json';
import { SCENE_SEGMENTS } from '../data/script';

const generatedSet = new Set<string>(manifest.voiceoverScenes ?? []);

export const SoundTrack: React.FC = () => {
  return (
    <>
      {/* Funny bouncy cartoon background music (quiet under voiceover) */}
      <Audio src={staticFile('audio/bgm.wav')} volume={0.22} />

      {/* Hindi neural voiceover clips per scene (auto-generated on GitHub Actions) */}
      {SCENE_SEGMENTS.map((seg) =>
        generatedSet.has(seg.id) ? (
          <Sequence
            key={`vo-${seg.id}`}
            from={seg.startFrame}
            durationInFrames={seg.endFrame - seg.startFrame}
          >
            <Audio src={staticFile(`audio/voiceover_${seg.id}.mp3`)} volume={1.0} />
          </Sequence>
        ) : null
      )}

      {/* Viral SFX cues synced to exact 3D animation moments */}
      {/* Hook: pop + gulp */}
      <Sequence from={0} durationInFrames={15}>
        <Audio src={staticFile('audio/sfx_pop.wav')} volume={0.55} />
      </Sequence>
      <Sequence from={32} durationInFrames={20}>
        <Audio src={staticFile('audio/sfx_gulp.wav')} volume={0.8} />
      </Sequence>

      {/* Dive into mouth whoosh */}
      <Sequence from={70} durationInFrames={20}>
        <Audio src={staticFile('audio/sfx_whoosh.wav')} volume={0.72} />
      </Sequence>

      {/* Throat tunnel rush whooshes */}
      <Sequence from={172} durationInFrames={20}>
        <Audio src={staticFile('audio/sfx_whoosh.wav')} volume={0.7} />
      </Sequence>
      <Sequence from={236} durationInFrames={20}>
        <Audio src={staticFile('audio/sfx_pop.wav')} volume={0.45} />
      </Sequence>

      {/* Stomach splash! */}
      <Sequence from={294} durationInFrames={28}>
        <Audio src={staticFile('audio/sfx_splash.wav')} volume={0.85} />
      </Sequence>
      <Sequence from={356} durationInFrames={15}>
        <Audio src={staticFile('audio/sfx_pop.wav')} volume={0.4} />
      </Sequence>

      {/* Acid fight boings! */}
      <Sequence from={462} durationInFrames={20}>
        <Audio src={staticFile('audio/sfx_boing.wav')} volume={0.62} />
      </Sequence>
      <Sequence from={515} durationInFrames={20}>
        <Audio src={staticFile('audio/sfx_boing.wav')} volume={0.6} />
      </Sequence>
      <Sequence from={568} durationInFrames={20}>
        <Audio src={staticFile('audio/sfx_boing.wav')} volume={0.62} />
      </Sequence>

      {/* 7 SAAL clock ticks */}
      {[622, 648, 674, 700, 720].map((f) => (
        <Sequence key={`tick-${f}`} from={f} durationInFrames={10}>
          <Audio src={staticFile('audio/sfx_tick.wav')} volume={0.55} />
        </Sequence>
      ))}

      {/* Reveal: Confetti explosion + happy ding! */}
      <Sequence from={734} durationInFrames={30}>
        <Audio src={staticFile('audio/sfx_explosion.wav')} volume={0.8} />
      </Sequence>
      <Sequence from={744} durationInFrames={35}>
        <Audio src={staticFile('audio/sfx_ding.wav')} volume={0.75} />
      </Sequence>

      {/* Loop transition whoosh */}
      <Sequence from={922} durationInFrames={20}>
        <Audio src={staticFile('audio/sfx_whoosh.wav')} volume={0.65} />
      </Sequence>
      <Sequence from={1030} durationInFrames={15}>
        <Audio src={staticFile('audio/sfx_pop.wav')} volume={0.45} />
      </Sequence>
    </>
  );
};
