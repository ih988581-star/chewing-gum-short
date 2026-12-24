import React, { useEffect } from 'react';
import { useThree } from '@react-three/fiber';
import { interpolate, useCurrentFrame } from 'remotion';
import * as THREE from 'three';
import { FPS, SCENE_SEGMENTS } from '../data/script';
import { BoyCharacter } from './BoyCharacter';
import { ThroatTunnel } from './ThroatTunnel';
import { StomachScene } from './StomachScene';
import { MythAndReveal } from './MythAndReveal';

export const getActiveScene = (frame: number) => {
  for (const seg of SCENE_SEGMENTS) {
    if (frame >= seg.startFrame && frame < seg.endFrame) {
      return {
        id: seg.id as
          | 'hook'
          | 'mouth'
          | 'throat'
          | 'stomach'
          | 'acid'
          | 'myth'
          | 'reveal'
          | 'loop',
        start: seg.startFrame,
        end: seg.endFrame,
      };
    }
  }
  const last = SCENE_SEGMENTS[SCENE_SEGMENTS.length - 1];
  return { id: 'loop' as const, start: last.startFrame, end: last.endFrame };
};

const BG_COLORS: Record<string, string> = {
  hook: '#1d1145',
  mouth: '#2a0924',
  throat: '#4d0b2c',
  stomach: '#280a33',
  acid: '#1f0b33',
  myth: '#38091a',
  reveal: '#08362a',
  loop: '#1d1145',
};

export const SceneDirector: React.FC = () => {
  const frame = useCurrentFrame();
  const { camera, scene } = useThree();
  const active = getActiveScene(frame);
  const localProgress = Math.max(
    0,
    Math.min(1, (frame - active.start) / Math.max(1, active.end - active.start))
  );
  const t = frame / FPS;

  // Punch-zoom beat every 1 second (24 frames)
  const beatPhase = (frame % FPS) / FPS;
  const punchZoom = Math.exp(-beatPhase * 9.0) * 0.55;

  useEffect(() => {
    scene.background = new THREE.Color(BG_COLORS[active.id]);

    let camX = Math.sin(t * 2.4) * 0.55;
    let camY = Math.cos(t * 1.9) * 0.32;
    let camZ = 6.2 - punchZoom;
    let lookX = 0;
    let lookY = -0.1;
    let lookZ = 0;
    let roll = Math.sin(t * 1.6) * 0.045;

    if (active.id === 'hook') {
      camZ = interpolate(localProgress, [0, 1], [6.4, 4.9]) - punchZoom * 0.8;
      camX = Math.sin(t * 5.2) * 0.42;
      camY = 0.05 + Math.cos(t * 4.1) * 0.18;
      lookY = -0.15;
    } else if (active.id === 'mouth') {
      camZ = interpolate(localProgress, [0, 1], [4.8, 0.75]);
      camX = Math.sin(t * 4.5) * 0.18;
      camY = interpolate(localProgress, [0, 1], [-0.15, -1.0]);
      lookY = interpolate(localProgress, [0, 1], [-0.25, -1.25]);
      roll = Math.sin(t * 4.8) * 0.12;
    } else if (active.id === 'throat') {
      camZ = 3.8 + Math.sin(t * 3.8) * 0.65 - punchZoom;
      camX = Math.sin(t * 4.2) * 0.75;
      camY = Math.cos(t * 3.7) * 0.55;
      lookZ = -4;
      roll = t * 0.75;
    } else if (active.id === 'stomach') {
      const angle = t * 1.35;
      const dist = 5.4 - localProgress * 0.9 - punchZoom * 0.8;
      camX = Math.sin(angle) * dist;
      camZ = Math.cos(angle) * dist;
      camY = 1.2 + Math.sin(t * 3.2) * 0.85;
      lookY = -0.25;
      roll = Math.sin(t * 2.5) * 0.08;
    } else if (active.id === 'acid') {
      const angle = t * 1.9;
      const dist = 4.6 + Math.sin(t * 5.0) * 0.55 - punchZoom * 0.7;
      const shake = Math.sin(t * 42) * 0.09;
      camX = Math.sin(angle) * dist + shake;
      camZ = Math.cos(angle) * dist;
      camY = 0.55 + Math.cos(t * 4.2) * 0.75 + shake;
      lookY = 0.0;
      roll = Math.sin(t * 4.5) * 0.1;
    } else if (active.id === 'myth') {
      const angle = t * 2.2;
      const dist = interpolate(localProgress, [0, 1], [6.6, 4.7]) - punchZoom * 0.6;
      camX = Math.sin(angle) * dist * 0.75;
      camZ = Math.cos(angle * 0.6) * dist;
      camY = Math.cos(t * 3.4) * 0.85;
      roll = Math.sin(t * 3.1) * 0.09;
    } else if (active.id === 'reveal') {
      const burstShake = localProgress < 0.12 ? Math.sin(frame * 2.4) * 0.25 : 0;
      camX = Math.sin(t * 3.5) * 0.7 + burstShake;
      camY = Math.cos(t * 2.8) * 0.5 + burstShake;
      camZ = interpolate(localProgress, [0, 1], [5.8, 3.6]) - punchZoom * 0.6;
      lookZ = -4;
      roll = Math.sin(t * 2.2) * 0.07;
    } else if (active.id === 'loop') {
      camZ = interpolate(localProgress, [0, 1], [4.6, 6.4]);
      camX = interpolate(localProgress, [0, 1], [0.65, 0]);
      camY = interpolate(localProgress, [0, 1], [0.35, 0.05]);
      lookY = -0.15;
      roll = interpolate(localProgress, [0, 1], [0.08, 0]);
    }

    camera.position.set(camX, camY, camZ);
    camera.lookAt(lookX, lookY, lookZ);
    camera.rotation.z += roll;
  }, [active.id, camera, frame, localProgress, punchZoom, scene, t]);

  const rimColor =
    active.id === 'acid' || active.id === 'stomach'
      ? '#9eff00'
      : active.id === 'myth'
        ? '#ff2a4d'
        : active.id === 'reveal'
          ? '#00ff99'
          : '#ff4fa3';

  return (
    <>
      {/* Lightweight 3-light setup (no shadows) for fast cloud CPU rendering */}
      <ambientLight intensity={0.95} />
      <directionalLight position={[4, 7, 6]} intensity={1.7} color="#fff7e6" />
      <pointLight position={[-4, 2, 3]} intensity={1.9} color={rimColor} distance={20} />

      {(active.id === 'hook' || active.id === 'mouth' || active.id === 'loop') && (
        <BoyCharacter
          frame={frame}
          mode={active.id}
          localProgress={localProgress}
        />
      )}

      {active.id === 'throat' && (
        <ThroatTunnel frame={frame} localProgress={localProgress} />
      )}

      {(active.id === 'stomach' || active.id === 'acid') && (
        <StomachScene
          frame={frame}
          acidMode={active.id === 'acid'}
          localProgress={localProgress}
        />
      )}

      {(active.id === 'myth' || active.id === 'reveal') && (
        <MythAndReveal
          frame={frame}
          phase={active.id}
          localProgress={localProgress}
        />
      )}
    </>
  );
};
