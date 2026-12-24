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
    (c) => frame >= c.startFrame - 2 && frame <= c.endFrame + 3
  );

  if (!activeChunk) return null;

  return (
    <div
      style={{
        position: 'absolute',
        left: 32,
        right: 32,
        bottom: 160,
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '10px 15px',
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

        const scale = isActive ? 1 + pop * 0.2 : 1;
        const translateY = isActive ? -pop * 7 : 0;

        return (
          <span
            key={`${item.sceneId}-${idx}-${item.word}`}
            style={{
              display: 'inline-block',
              fontFamily: '"Liberation Sans", "DejaVu Sans", Arial, sans-serif',
              fontWeight: 900,
              fontSize: 54,
              lineHeight: 1.06,
              letterSpacing: -0.5,
              textTransform: 'uppercase',
              color: isActive ? '#FFE600' : isPast ? '#FFFFFF' : 'rgba(255,255,255,0.88)',
              transform: `scale(${scale}) translateY(${translateY}px)`,
              WebkitTextStroke: isActive ? '4px #12081F' : '3px #12081F',
              paintOrder: 'stroke fill',
              textShadow: isActive
                ? '0 6px 18px rgba(0,0,0,0.85)'
                : '0 5px 14px rgba(0,0,0,0.75)',
              backgroundColor: isActive ? 'rgba(18, 8, 31, 0.58)' : 'transparent',
              padding: isActive ? '4px 12px' : '4px 6px',
              borderRadius: 14,
            }}
          >
            {item.word}
          </span>
        );
      })}
    </div>
  );
};
