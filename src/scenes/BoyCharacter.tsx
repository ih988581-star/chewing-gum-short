import React from 'react';
import { FPS } from '../data/script';
import { GumBlob } from './GumBlob';

interface BoyCharacterProps {
  frame: number;
  mode: 'hook' | 'mouth' | 'loop';
  localProgress: number;
}

export const BoyCharacter: React.FC<BoyCharacterProps> = ({
  frame,
  mode,
  localProgress,
}) => {
  const t = frame / FPS;

  const headBob = Math.sin(t * 6.5) * 0.09;
  const headTilt = Math.sin(t * 3.8) * 0.06;
  const breathe = 1 + Math.sin(t * 5.0) * 0.03;

  const shock =
    mode === 'hook'
      ? Math.min(1, localProgress * 1.4)
      : mode === 'mouth'
        ? 1
        : 0.75 + Math.sin(t * 8) * 0.15;

  const mouthOpen =
    mode === 'mouth'
      ? 1.55 + Math.sin(t * 14) * 0.08
      : mode === 'hook'
        ? 0.45 + shock * 0.92 + Math.sin(t * 18) * 0.08
        : 0.65 + Math.sin(t * 12) * 0.22;

  const gumY =
    mode === 'hook'
      ? -0.45 - Math.max(0, localProgress - 0.35) * 1.3
      : mode === 'mouth'
        ? -0.42 - localProgress * 1.2
        : -0.42 + Math.sin(t * 9) * 0.08;

  const gumZ =
    mode === 'hook'
      ? 1.62 - Math.max(0, localProgress - 0.35) * 0.95
      : mode === 'mouth'
        ? 1.25 - localProgress * 1.55
        : 1.55;

  const gumVisible = mode === 'hook' ? localProgress < 0.88 : true;

  const browLift = 0.62 + shock * 0.26 + Math.sin(t * 16) * 0.035;
  const pupilShakeX = Math.sin(t * 28) * 0.03 * shock;
  const pupilShakeY = Math.cos(t * 32) * 0.025 * shock;
  const eyeScale = 1 + shock * 0.24;

  const gulpBulge =
    mode === 'hook' && localProgress > 0.45
      ? Math.sin(((localProgress - 0.45) / 0.55) * Math.PI) * 0.32
      : 0;

  return (
    <group position={[0, -0.35 + headBob, 0]} rotation={[0, Math.sin(t * 2.2) * 0.14, headTilt]}>
      <mesh position={[0, 0.2, -3.2]} rotation={[0, 0, t * 1.2]}>
        <torusGeometry args={[3.4, 0.16, 8, 28]} />
        <meshBasicMaterial color="#ffe600" />
      </mesh>
      <mesh position={[0, 0.2, -3.8]} rotation={[0, 0, -t * 0.9]}>
        <torusGeometry args={[4.4, 0.22, 8, 28]} />
        <meshBasicMaterial color="#ff4fa3" />
      </mesh>

      <group position={[0, -2.55, -0.15]} scale={[breathe, breathe, 1]}>
        <mesh>
          <capsuleGeometry args={[1.38, 1.4, 8, 16]} />
          <meshStandardMaterial color="#00c2ff" roughness={0.48} />
        </mesh>
        <mesh position={[0, 1.15, 0.12]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.92, 0.24, 8, 18]} />
          <meshStandardMaterial color="#0095d9" roughness={0.5} />
        </mesh>
        <mesh position={[-0.36, 0.55, 1.18]} rotation={[0, 0, Math.sin(t * 6) * 0.12]}>
          <cylinderGeometry args={[0.04, 0.04, 0.85, 6]} />
          <meshBasicMaterial color="#ffe600" />
        </mesh>
        <mesh position={[0.36, 0.55, 1.18]} rotation={[0, 0, -Math.sin(t * 6) * 0.12]}>
          <cylinderGeometry args={[0.04, 0.04, 0.85, 6]} />
          <meshBasicMaterial color="#ffe600" />
        </mesh>
      </group>

      <mesh position={[0, -1.32, 0.05]}>
        <cylinderGeometry args={[0.52, 0.62, 1.15, 12]} />
        <meshStandardMaterial color="#ffbe92" roughness={0.55} />
      </mesh>
      {gulpBulge > 0.02 && (
        <mesh position={[0, -1.18 - gulpBulge * 0.7, 0.45]} scale={[1 + gulpBulge, 0.85, 1 + gulpBulge]}>
          <sphereGeometry args={[0.34, 12, 12]} />
          <meshStandardMaterial color="#ffb484" roughness={0.5} />
        </mesh>
      )}

      <mesh scale={[1.06, 1.12, 1.0]}>
        <sphereGeometry args={[1.65, 20, 20]} />
        <meshStandardMaterial color="#ffc69c" roughness={0.48} />
      </mesh>

      <mesh position={[-1.68, 0.05, -0.05]}>
        <sphereGeometry args={[0.38, 10, 10]} />
        <meshStandardMaterial color="#ffb382" roughness={0.52} />
      </mesh>
      <mesh position={[1.68, 0.05, -0.05]}>
        <sphereGeometry args={[0.38, 10, 10]} />
        <meshStandardMaterial color="#ffb382" roughness={0.52} />
      </mesh>

      <mesh position={[-0.96, -0.28, 1.28]} scale={[1, 0.7, 0.5]}>
        <sphereGeometry args={[0.32, 10, 10]} />
        <meshBasicMaterial color="#ff738f" />
      </mesh>
      <mesh position={[0.96, -0.28, 1.28]} scale={[1, 0.7, 0.5]}>
        <sphereGeometry args={[0.32, 10, 10]} />
        <meshBasicMaterial color="#ff738f" />
      </mesh>

      <group position={[0, 0.82, -0.1]}>
        <mesh position={[0, 0.35, -0.08]} scale={[1.1, 0.78, 1.05]}>
          <sphereGeometry args={[1.52, 14, 14]} />
          <meshStandardMaterial color="#1f1b33" roughness={0.75} />
        </mesh>
        {[-0.85, -0.35, 0.15, 0.65, 1.0].map((hx, idx) => (
          <mesh
            key={idx}
            position={[hx, 1.1 + (idx % 2) * 0.18, 0.52 - Math.abs(hx) * 0.2]}
            rotation={[0.35 + Math.sin(t * 7 + idx) * 0.06, 0, -hx * 0.38]}
          >
            <coneGeometry args={[0.38, 0.92, 8]} />
            <meshStandardMaterial color="#25203d" roughness={0.72} />
          </mesh>
        ))}
      </group>

      <mesh position={[0, -0.04, 1.62]}>
        <sphereGeometry args={[0.21, 10, 10]} />
        <meshStandardMaterial color="#ffa673" roughness={0.48} />
      </mesh>

      {[-0.58, 0.58].map((ex, idx) => (
        <group key={idx} position={[ex, 0.34, 1.36]} scale={eyeScale}>
          <mesh>
            <sphereGeometry args={[0.42, 14, 14]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>
          <mesh position={[0, 0, -0.04]} scale={1.06}>
            <sphereGeometry args={[0.42, 12, 12]} />
            <meshBasicMaterial color="#1c1630" side={1} />
          </mesh>
          <mesh position={[pupilShakeX, pupilShakeY, 0.36]}>
            <sphereGeometry args={[0.145, 10, 10]} />
            <meshBasicMaterial color="#110d20" />
          </mesh>
          <mesh position={[0.08 + pupilShakeX, 0.09 + pupilShakeY, 0.46]}>
            <sphereGeometry args={[0.055, 8, 8]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>
        </group>
      ))}

      <mesh position={[-0.62, browLift, 1.5]} rotation={[0, 0, 0.32 + shock * 0.14]}>
        <boxGeometry args={[0.68, 0.14, 0.14]} />
        <meshBasicMaterial color="#1f1b33" />
      </mesh>
      <mesh position={[0.62, browLift, 1.5]} rotation={[0, 0, -0.32 - shock * 0.14]}>
        <boxGeometry args={[0.68, 0.14, 0.14]} />
        <meshBasicMaterial color="#1f1b33" />
      </mesh>

      <group position={[0, -0.78, 1.38]} scale={[1.15, mouthOpen, 0.85]}>
        <mesh>
          <sphereGeometry args={[0.48, 14, 14]} />
          <meshBasicMaterial color="#2a0717" />
        </mesh>
        <mesh scale={[1.08, 1.06, 0.45]}>
          <torusGeometry args={[0.45, 0.08, 8, 20]} />
          <meshStandardMaterial color="#e05a6d" roughness={0.35} />
        </mesh>
        <mesh position={[0, 0.33, 0.18]}>
          <boxGeometry args={[0.56, 0.14, 0.14]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>
        <mesh position={[0, -0.32, 0.16]} scale={[0.72, 0.35, 0.55]}>
          <sphereGeometry args={[0.42, 10, 10]} />
          <meshBasicMaterial color="#ff4c7b" />
        </mesh>
      </group>

      {[0, 1, 2, 3].map((i) => {
        const angle = (i / 4) * Math.PI * 1.4 - 0.7 + Math.sin(t * 2 + i) * 0.12;
        const cycle = (t * 2.2 + i * 0.27) % 1;
        const dist = 1.9 + cycle * 1.05;
        const sx = Math.cos(angle) * dist * (i % 2 === 0 ? 1 : -1);
        const sy = 0.75 + Math.sin(angle) * dist * 0.65 - cycle * 0.5;
        return (
          <mesh
            key={i}
            position={[sx, sy, 0.65]}
            rotation={[0, 0, angle]}
            scale={1 - cycle * 0.45}
          >
            <coneGeometry args={[0.14, 0.34, 8]} />
            <meshBasicMaterial color="#7ce8ff" />
          </mesh>
        );
      })}

      {gumVisible && (
        <GumBlob
          frame={frame}
          position={[0, gumY, gumZ]}
          scale={mode === 'mouth' ? 0.52 + localProgress * 0.15 : 0.42}
          stretch={mode === 'hook' ? Math.max(0, localProgress - 0.3) * 0.5 : 0.2}
          speedMultiplier={1.4}
        />
      )}
    </group>
  );
};
