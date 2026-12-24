import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { DURATION_IN_FRAMES } from '../data/script';

const CUT_FRAMES = [58, 139, 235, 355, 492, 588, 739];

export const TopOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  let flashOpacity = 0;
  for (const cut of CUT_FRAMES) {
    const dist = Math.abs(frame - cut);
    if (dist <= 2) {
      flashOpacity = Math.max(flashOpacity, interpolate(dist, [0, 2], [0.4, 0]));
    }
  }

  const showHook = frame < 58;
  const hookPop = spring({
    frame,
    fps,
    config: { damping: 10, stiffness: 220, mass: 0.7 },
  });
  const hookBounce = 1 + Math.sin(frame * 0.42) * 0.035;

  const showMyth = frame >= 492 && frame < 588;
  const mythPop = spring({
    frame: Math.max(0, frame - 492),
    fps,
    config: { damping: 11, stiffness: 200 },
  });
  const mythShake = Math.sin(frame * 1.6) * 3;

  const showReveal = frame >= 588 && frame < 739;
  const revealPop = spring({
    frame: Math.max(0, frame - 588),
    fps,
    config: { damping: 10, stiffness: 240 },
  });

  const progressPct = (frame / DURATION_IN_FRAMES) * 100;

  return (
    <>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(180deg, rgba(12,6,28,0.45) 0%, rgba(0,0,0,0) 24%, rgba(0,0,0,0) 68%, rgba(10,4,22,0.65) 100%)',
          pointerEvents: 'none',
          zIndex: 10,
        }}
      />

      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 8,
          backgroundColor: 'rgba(255,255,255,0.2)',
          zIndex: 40,
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${progressPct}%`,
            background: 'linear-gradient(90deg, #FFE600, #FF4FA3)',
          }}
        />
      </div>

      {showHook && (
        <div
          style={{
            position: 'absolute',
            top: 86,
            left: 28,
            right: 28,
            display: 'flex',
            justifyContent: 'center',
            zIndex: 35,
            pointerEvents: 'none',
            transform: `scale(${Math.max(0.88, hookPop) * hookBounce})`,
          }}
        >
          <div
            style={{
              fontFamily: '"Liberation Sans", "DejaVu Sans", Arial, sans-serif',
              fontWeight: 900,
              fontSize: 64,
              lineHeight: 1.05,
              textAlign: 'center',
              color: '#FFE600',
              WebkitTextStroke: '4px #180624',
              paintOrder: 'stroke fill',
              backgroundColor: 'rgba(255, 45, 133, 0.28)',
              border: '4px solid #FFE600',
              borderRadius: 24,
              padding: '15px 28px',
            }}
          >
            Gum nigal li to?
          </div>
        </div>
      )}

      {showMyth && (
        <div
          style={{
            position: 'absolute',
            top: 104,
            left: 40,
            right: 40,
            display: 'flex',
            justifyContent: 'center',
            zIndex: 35,
            pointerEvents: 'none',
            transform: `scale(${mythPop}) translateX(${mythShake}px) rotate(-3deg)`,
          }}
        >
          <div
            style={{
              fontFamily: '"Liberation Sans", "DejaVu Sans", Arial, sans-serif',
              fontWeight: 900,
              fontSize: 64,
              color: '#FFFFFF',
              background: 'linear-gradient(135deg, #FF1744, #D50000)',
              border: '5px solid #FFE600',
              borderRadius: 24,
              padding: '12px 32px',
              textShadow: '0 4px 0 #5E0012',
            }}
          >
            7 SAAL?! ⏰
          </div>
        </div>
      )}

      {showReveal && (
        <div
          style={{
            position: 'absolute',
            top: 96,
            left: 32,
            right: 32,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 10,
            zIndex: 35,
            pointerEvents: 'none',
            transform: `scale(${revealPop})`,
          }}
        >
          <div
            style={{
              fontFamily: '"Liberation Sans", "DejaVu Sans", Arial, sans-serif',
              fontWeight: 900,
              fontSize: 28,
              color: '#FFE600',
              letterSpacing: 2,
              textShadow: '0 3px 8px rgba(0,0,0,0.85)',
            }}
          >
            7 SAAL NAHI! ❌
          </div>
          <div
            style={{
              fontFamily: '"Liberation Sans", "DejaVu Sans", Arial, sans-serif',
              fontWeight: 900,
              fontSize: 56,
              color: '#0B2E1E',
              background: 'linear-gradient(135deg, #00FF88, #B9FF3B)',
              border: '4px solid #FFFFFF',
              borderRadius: 24,
              padding: '12px 30px',
            }}
          >
            Sirf 2-3 DIN! ✅
          </div>
        </div>
      )}

      {flashOpacity > 0.01 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: frame >= 586 && frame <= 592 ? '#B9FF3B' : '#FFFFFF',
            opacity: flashOpacity,
            pointerEvents: 'none',
            zIndex: 50,
          }}
        />
      )}
    </>
  );
};
