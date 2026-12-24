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
  stomach: '#260a38',
  acid: '#1f0b38',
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

  // Subtle punch-zoom beat every 1 second so scene feels alive without getting too close!
  const beatPhase = (frame % FPS) / FPS;
  const punchZoom = Math.exp(-beatPhase * 9.0) * 0.45;

  useEffect(() => {
    scene.background = new THREE.Color(BG_COLORS[active.id]);

    let camX = Math.sin(t * 1.8) * 0.65;
    let camY = -0.15 + Math.cos(t * 1.5) * 0.35;
    let camZ = 11.4 - punchZoom;
    let lookX = 0;
    let lookY = -0.2;
    let lookZ = 0;
    let roll = Math.sin(t * 1.4) * 0.035;

    if (active.id === 'hook') {
      // Full boy visible head-to-toe with room for top banner & bottom captions!
      camZ = interpolate(localProgress, [0, 1], [12.4, 10.9]) - punchZoom * 0.5;
      camX = Math.sin(t * 3.0) * 0.45;
      camY = -0.2 + Math.cos(t * 2.5) * 0.18;
      lookY = -0.35;
    } else if (active.id === 'mouth') {
      // Smooth push toward boy & pink gum — face stays WELL under half the screen!
      camZ = interpolate(localProgress, [0, 1], [10.8, 7.6]);
      camX = Math.sin(t * 3.2) * 0.35;
      camY = interpolate(localProgress, [0, 1], [-0.15, 0.35]);
      lookY = interpolate(localProgress, [0, 1], [-0.15, 0.5]);
      roll = Math.sin(t * 3.2) * 0.05;
    } else if (active.id === 'throat') {
      // Wide clear throat tunnel with gum centered
      camZ = 8.8 + Math.sin(t * 3.2) * 0.55 - punchZoom * 0.5;
      camX = Math.sin(t * 3.5) * 0.85;
      camY = Math.cos(t * 3.0) * 0.6;
      lookZ = -2;
      roll = Math.sin(t * 1.8) * 0.16;
    } else if (active.id === 'stomach') {
      // Clear front cutaway view of full J-shaped stomach + gum in center!
      camX = Math.sin(t * 1.6) * 1.45;
      camY = 0.55 + Math.cos(t * 1.4) * 0.55;
      camZ = interpolate(localProgress, [0, 1], [11.6, 10.2]) - punchZoom * 0.4;
      lookY = 0.05;
      roll = Math.sin(t * 1.6) * 0.03;
    } else if (active.id === 'acid') {
      // Wide acid fight view — stomach walls + orbiting acid + centered pink gum!
      const shake = Math.sin(t * 32) * 0.08;
      camX = Math.sin(t * 2.1) * 1.7 + shake;
      camY = 0.4 + Math.cos(t * 1.8) * 0.65 + shake;
      camZ = 10.6 - punchZoom * 0.5;
      lookY = 0.1;
      roll = Math.sin(t * 2.6) * 0.045;
    } else if (active.id === 'myth') {
      // Full 7 SAAL warning clock rings + gum in center
      camZ = interpolate(localProgress, [0, 1], [11.6, 9.8]) - punchZoom * 0.5;
      camX = Math.sin(t * 2.0) * 1.2;
      camY = Math.cos(t * 1.9) * 0.65;
      roll = Math.sin(t * 2.4) * 0.05;
    } else if (active.id === 'reveal') {
      // Wide exit tunnel + confetti burst + gum zooming toward light
      const burstShake = localProgress < 0.12 ? Math.sin(frame * 2.2) * 0.2 : 0;
      camX = Math.sin(t * 2.8) * 0.9 + burstShake;
      camY = Math.cos(t * 2.4) * 0.55 + burstShake;
      camZ = interpolate(localProgress, [0, 1], [11.0, 9.2]) - punchZoom * 0.5;
      lookZ = -2;
      roll = Math.sin(t * 2.0) * 0.045;
    } else if (active.id === 'loop') {
      // Seamlessly pull back to exact Frame 0 full-boy pose!
      camZ = interpolate(localProgress, [0, 1], [10.0, 12.4]);
      camX = interpolate(localProgress, [0, 1], [0.7, 0]);
      camY = interpolate(localProgress, [0, 1], [0.25, -0.2]);
      lookY = -0.35;
      roll = interpolate(localProgress, [0, 1], [0.05, 0]);
    }

    camera.position.set(camX, camY, camZ);
    camera.lookAt(lookX, lookY, lookZ);
    camera.rotation.z += roll;
  }, [active.id, camera, frame, localProgress, punchZoom, scene, t]);

  const rimColor =
    active.id === 'acid' || active.id === 'stomach'
      ? '#ff66a3'
      : active.id === 'myth'
        ? '#ff2a4d'
        : active.id === 'reveal'
          ? '#00ff99'
          : '#ff4fa3';

  return (
    <>
      <ambientLight intensity={0.95} />
      <directionalLight position={[4, 7, 8]} intensity={1.7} color="#fff7e6" />
      <pointLight position={[-5, 2, 5]} intensity={1.9} color={rimColor} distance={26} />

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
