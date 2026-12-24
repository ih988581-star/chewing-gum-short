import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import captionsData from '../data/captions.json';
import type { WordCaption } from '../data/script';

const captions = captionsData as WordCaption[];

interface CaptionChunk {
  words: WordCaption[];
  startFrame: number;
  endFrame: number;
  sceneId: string;
}

// Group words into short, punchy 3-word lines for fast mobile Shorts reading
const buildChunks = (items: WordCaption[]): CaptionChunk[] => {
  const chunks: CaptionChunk[] = [];
  let current: WordCaption[] = [];

  for (let i = 0; i < items.length; i++) {
    const w = items[i];
    if (
      current.length > 0 &&
      (current.length >= 3 || current[0].sceneId !== w.sceneId)
    ) {
      chunks.push({
        words: current,
        startFrame: current[0].startFrame,
        endFrame: current[current.length - 1].endFrame,
        sceneId: current[0].sceneId,
      });
      current = [];
    }
    current.push(w);
  }
  if (current.length > 0) {
    chunks.push({
      words: current,
      startFrame: current[0].startFrame,
      endFrame: current[current.length - 1].endFrame,
      sceneId: current[0].sceneId,
    });
  }
  return chunks;
};

const CHUNKS = buildChunks(captions);

export const WordCaptions: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const activeChunk = CHUNKS.find(
    (c) => frame >= c.startFrame - 2 && frame <= c.endFrame + 4
  );

  if (!activeChunk) return null;

  return (
    <div
      style={{
        position: 'absolute',
        left: 48,
        right: 48,
        bottom: 240,
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '16px 22px',
        pointerEvents: 'none',
        zIndex: 30,
      }}
    >
      {activeChunk.words.map((item, idx) => {
        const isActive = frame >= item.startFrame && frame <= item.endFrame;
        const isPast = frame > item.endFrame;
        const pop = isActive
          ? spring({
              frame: frame - item.startFrame,
              fps,
              config: { damping: 12, stiffness: 260, mass: 0.6 },
            })
          : 0;

        const scale = isActive ? 1 + pop * 0.22 : 1;
        const translateY = isActive ? -pop * 10 : 0;

        return (
          <span
            key={`${item.sceneId}-${idx}-${item.word}`}
            style={{
              display: 'inline-block',
              fontFamily:
                '"Montserrat", "Poppins", "Arial Black", Impact, sans-serif',
              fontWeight: 900,
              fontSize: 78,
              lineHeight: 1.05,
              letterSpacing: -1,
              textTransform: 'uppercase',
              color: isActive ? '#FFE600' : isPast ? '#FFFFFF' : 'rgba(255,255,255,0.88)',
              transform: `scale(${scale}) translateY(${translateY}px)`,
              WebkitTextStroke: isActive ? '5px #12081F' : '4px #12081F',
              paintOrder: 'stroke fill',
              textShadow: isActive
                ? '0 10px 28px rgba(0,0,0,0.85), 0 0 26px rgba(255,230,0,0.65)'
                : '0 8px 20px rgba(0,0,0,0.75)',
              backgroundColor: isActive ? 'rgba(18, 8, 31, 0.58)' : 'transparent',
              padding: isActive ? '6px 18px' : '6px 8px',
              borderRadius: 20,
            }}
          >
            {item.word}
          </span>
        );
      })}
    </div>
  );
};
