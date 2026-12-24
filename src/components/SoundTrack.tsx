import React from 'react';
import { Audio, Sequence, staticFile } from 'remotion';
import manifest from '../data/audio_manifest.json';
import { SCENE_SEGMENTS } from '../data/script';

const generatedSet = new Set<string>(manifest.voiceoverScenes ?? []);

export const SoundTrack: React.FC = () => {
  return (
    <>
      <Audio src={staticFile('audio/bgm.wav')} volume={0.22} />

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

      {/* SFX cues synced for 24fps (exact same second timestamps as before) */}
      <Sequence from={0} durationInFrames={12}>
        <Audio src={staticFile('audio/sfx_pop.wav')} volume={0.55} />
      </Sequence>
      <Sequence from={26} durationInFrames={16}>
        <Audio src={staticFile('audio/sfx_gulp.wav')} volume={0.8} />
      </Sequence>
      <Sequence from={56} durationInFrames={16}>
        <Audio src={staticFile('audio/sfx_whoosh.wav')} volume={0.72} />
      </Sequence>
      <Sequence from={138} durationInFrames={16}>
        <Audio src={staticFile('audio/sfx_whoosh.wav')} volume={0.7} />
      </Sequence>
      <Sequence from={189} durationInFrames={16}>
        <Audio src={staticFile('audio/sfx_pop.wav')} volume={0.45} />
      </Sequence>
      <Sequence from={235} durationInFrames={22}>
        <Audio src={staticFile('audio/sfx_splash.wav')} volume={0.85} />
      </Sequence>
      <Sequence from={285} durationInFrames={12}>
        <Audio src={staticFile('audio/sfx_pop.wav')} volume={0.4} />
      </Sequence>
      <Sequence from={370} durationInFrames={16}>
        <Audio src={staticFile('audio/sfx_boing.wav')} volume={0.62} />
      </Sequence>
      <Sequence from={412} durationInFrames={16}>
        <Audio src={staticFile('audio/sfx_boing.wav')} volume={0.6} />
      </Sequence>
      <Sequence from={454} durationInFrames={16}>
        <Audio src={staticFile('audio/sfx_boing.wav')} volume={0.62} />
      </Sequence>

      {[498, 518, 539, 560, 576].map((f) => (
        <Sequence key={`tick-${f}`} from={f} durationInFrames={8}>
          <Audio src={staticFile('audio/sfx_tick.wav')} volume={0.55} />
        </Sequence>
      ))}

      <Sequence from={587} durationInFrames={24}>
        <Audio src={staticFile('audio/sfx_explosion.wav')} volume={0.8} />
      </Sequence>
      <Sequence from={595} durationInFrames={28}>
        <Audio src={staticFile('audio/sfx_ding.wav')} volume={0.75} />
      </Sequence>

      <Sequence from={738} durationInFrames={16}>
        <Audio src={staticFile('audio/sfx_whoosh.wav')} volume={0.65} />
      </Sequence>
      <Sequence from={824} durationInFrames={12}>
        <Audio src={staticFile('audio/sfx_pop.wav')} volume={0.45} />
      </Sequence>
    </>
  );
};
