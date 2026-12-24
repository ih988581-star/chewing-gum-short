import React from 'react';
import { GumBlob } from './GumBlob';

interface MythAndRevealProps {
  frame: number;
  phase: 'myth' | 'reveal';
  localProgress: number; // 0..1
}

export const MythAndReveal: React.FC<MythAndRevealProps> = ({
  frame,
  phase,
  localProgress,
}) => {
  const t = frame / 30;

  if (phase === 'myth') {
    // Dramatic crimson & gold spinning clock tension around the gum!
    return (
      <group>
        {/* Giant rotating warning clock rings */}
        <mesh rotation={[0, 0, t * 2.2]}>
          <torusGeometry args={[2.9, 0.22, 16, 48]} />
          <meshStandardMaterial
            color="#ff2a4d"
            emissive="#ff0033"
            emissiveIntensity={0.85}
            roughness={0.25}
          />
        </mesh>
        <mesh rotation={[Math.PI / 5, t * 1.4, -t * 2.8]}>
          <torusGeometry args={[3.5, 0.14, 14, 48]} />
          <meshStandardMaterial
            color="#ffe600"
            emissive="#ffae00"
            emissiveIntensity={0.9}
          />
        </mesh>

        {/* Fast spinning clock hands */}
        <group position={[0, 0, -0.5]}>
          <mesh rotation={[0, 0, -t * 9.5]}>
            <boxGeometry args={[0.18, 2.35, 0.18]} />
            <meshStandardMaterial color="#ffe600" emissive="#ff9900" emissiveIntensity={0.9} />
          </mesh>
          <mesh rotation={[0, 0, -t * 2.8]}>
            <boxGeometry args={[0.24, 1.55, 0.2]} />
            <meshStandardMaterial color="#ffffff" emissive="#ff5c7c" emissiveIntensity={0.6} />
          </mesh>
        </group>

        {/* Floating red warning cubes swirling */}
        {Array.from({ length: 14 }, (_, i) => {
          const angle = (i / 14) * Math.PI * 2 + t * 2.4;
          const r = 3.9 + Math.sin(t * 5 + i) * 0.45;
          return (
            <mesh
              key={`warn-${i}`}
              position={[Math.cos(angle) * r, Math.sin(angle) * r, Math.sin(t * 3 + i) * 1.2]}
              rotation={[t * 4 + i, t * 3, 0]}
            >
              <octahedronGeometry args={[0.28, 0]} />
              <meshStandardMaterial
                color={i % 2 === 0 ? '#ff2a4d' : '#ffe600'}
                emissive={i % 2 === 0 ? '#ff0033' : '#ffaa00'}
                emissiveIntensity={0.75}
              />
            </mesh>
          );
        })}

        {/* Gum looks stuck & wide-eyed in the middle */}
        <GumBlob
          frame={frame}
          position={[0, Math.sin(t * 6) * 0.2, 0.35]}
          scale={1.32 + Math.sin(t * 14) * 0.06}
          speedMultiplier={0.75}
        />
      </group>
    );
  }

  // REVEAL PHASE: Confetti explosion + bright emerald victory slide toward exit light!
  const burst = Math.min(1, localProgress * 3.0);
  const colors = ['#00ff88', '#ffe600', '#ff4fa3', '#00d9ff', '#ffffff'];

  return (
    <group>
      {/* Clean bright emerald/cyan intestine highway rings zooming past! */}
      {Array.from({ length: 18 }, (_, i) => {
        const rawZ = ((i * 1.7 + t * 15.0) % (18 * 1.7)) - 22;
        return (
          <mesh
            key={`exit-${i}`}
            position={[Math.sin(rawZ * 0.24 + t * 3) * 0.55, Math.cos(rawZ * 0.24 + t * 2.5) * 0.45, rawZ]}
            rotation={[0, 0, t * 1.3 + i * 0.3]}
          >
            <torusGeometry args={[2.8, 0.28, 12, 36]} />
            <meshStandardMaterial
              color={i % 2 === 0 ? '#00e676' : '#00c4ff'}
              emissive={i % 2 === 0 ? '#00a152' : '#0077c2'}
              emissiveIntensity={0.55}
              roughness={0.28}
            />
          </mesh>
        );
      })}

      {/* Bright glowing sunshine exit portal ahead */}
      <mesh position={[0, 0, -14]}>
        <circleGeometry args={[3.4, 32]} />
        <meshBasicMaterial color="#fff9c4" />
      </mesh>

      {/* Explosive 3D confetti shards popping outward as myth shatters! */}
      {Array.from({ length: 34 }, (_, i) => {
        const a1 = i * 2.39996;
        const a2 = ((i % 9) / 9) * Math.PI - Math.PI / 2;
        const dist = 0.8 + burst * (3.2 + (i % 5) * 0.9);
        const x = Math.cos(a1) * Math.cos(a2) * dist;
        const y = Math.sin(a2) * dist + Math.sin(t * 6 + i) * 0.25;
        const z = Math.sin(a1) * Math.cos(a2) * dist * 0.65;
        return (
          <mesh
            key={`conf-${i}`}
            position={[x, y, z]}
            rotation={[t * 6 + i, t * 5 + i * 0.7, t * 4]}
            scale={1 - localProgress * 0.45}
          >
            <boxGeometry args={[0.26, 0.14, 0.08]} />
            <meshStandardMaterial
              color={colors[i % colors.length]}
              emissive={colors[i % colors.length]}
              emissiveIntensity={0.65}
            />
          </mesh>
        );
      })}

      {/* Happy pink gum zooming freely out toward the light! */}
      <GumBlob
        frame={frame}
        position={[
          Math.sin(t * 5.2) * 0.45,
          Math.cos(t * 4.8) * 0.38,
          -0.6 - localProgress * 2.6,
        ]}
        scale={1.18}
        speedMultiplier={2.0}
      />
    </group>
  );
};
