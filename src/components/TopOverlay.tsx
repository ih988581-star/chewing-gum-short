import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

const CUT_FRAMES = [72, 174, 294, 444, 615, 735, 924];

export const TopOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Quick snappy flash on scene cuts for high-energy viral pacing
  let flashOpacity = 0;
  for (const cut of CUT_FRAMES) {
    const dist = Math.abs(frame - cut);
    if (dist <= 3) {
      flashOpacity = Math.max(flashOpacity, interpolate(dist, [0, 3], [0.42, 0]));
    }
  }

  // HOOK banner (frame 0..72): BIG text right from Frame 0!
  const showHook = frame < 72;
  const hookPop = spring({
    frame,
    fps,
    config: { damping: 10, stiffness: 220, mass: 0.7 },
  });
  const hookBounce = 1 + Math.sin(frame * 0.35) * 0.035;

  // MYTH badge (frame 615..735): "7 SAAL?!"
  const showMyth = frame >= 615 && frame < 735;
  const mythPop = spring({
    frame: Math.max(0, frame - 615),
    fps,
    config: { damping: 11, stiffness: 200 },
  });
  const mythShake = Math.sin(frame * 1.4) * 4;

  // REVEAL badge (frame 735..924): Revealed ONLY at the end!
  const showReveal = frame >= 735 && frame < 924;
  const revealPop = spring({
    frame: Math.max(0, frame - 735),
    fps,
    config: { damping: 10, stiffness: 240 },
  });

  // Thin top viral progress bar
  const progressPct = (frame / 1050) * 100;

  return (
    <>
      {/* Subtle dark vignette top & bottom for mobile readability */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(180deg, rgba(12,6,28,0.48) 0%, rgba(0,0,0,0) 24%, rgba(0,0,0,0) 68%, rgba(10,4,22,0.68) 100%)',
          pointerEvents: 'none',
          zIndex: 10,
        }}
      />

      {/* Top progress bar */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 10,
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

      {/* HOOK: First 2 seconds BIG text: "Gum nigal li to?" */}
      {showHook && (
        <div
          style={{
            position: 'absolute',
            top: 130,
            left: 44,
            right: 44,
            display: 'flex',
            justifyContent: 'center',
            zIndex: 35,
            pointerEvents: 'none',
            transform: `scale(${Math.max(0.88, hookPop) * hookBounce})`,
          }}
        >
          <div
            style={{
              fontFamily:
                '"Montserrat", "Poppins", "Arial Black", Impact, sans-serif',
              fontWeight: 900,
              fontSize: 94,
              lineHeight: 1.05,
              textAlign: 'center',
              color: '#FFE600',
              WebkitTextStroke: '6px #180624',
              paintOrder: 'stroke fill',
              textShadow:
                '0 14px 35px rgba(0,0,0,0.8), 0 0 38px rgba(255,79,163,0.75)',
              backgroundColor: 'rgba(255, 45, 133, 0.25)',
              border: '5px solid #FFE600',
              borderRadius: 34,
              padding: '22px 42px',
            }}
          >
            Gum nigal li to?
          </div>
        </div>
      )}

      {/* MYTH TEASE: "7 SAAL?!" */}
      {showMyth && (
        <div
          style={{
            position: 'absolute',
            top: 155,
            left: 60,
            right: 60,
            display: 'flex',
            justifyContent: 'center',
            zIndex: 35,
            pointerEvents: 'none',
            transform: `scale(${mythPop}) translateX(${mythShake}px) rotate(-3deg)`,
          }}
        >
          <div
            style={{
              fontFamily: '"Arial Black", Impact, sans-serif',
              fontWeight: 900,
              fontSize: 96,
              color: '#FFFFFF',
              background: 'linear-gradient(135deg, #FF1744, #D50000)',
              border: '6px solid #FFE600',
              borderRadius: 32,
              padding: '18px 48px',
              boxShadow: '0 16px 40px rgba(255,23,68,0.65)',
              textShadow: '0 6px 0 #5E0012',
            }}
          >
            7 SAAL?! ⏰
          </div>
        </div>
      )}

      {/* REVEAL (Only at the end!): "Sirf 2-3 DIN!" */}
      {showReveal && (
        <div
          style={{
            position: 'absolute',
            top: 145,
            left: 48,
            right: 48,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 14,
            zIndex: 35,
            pointerEvents: 'none',
            transform: `scale(${revealPop})`,
          }}
        >
          <div
            style={{
              fontFamily: '"Arial Black", Impact, sans-serif',
              fontWeight: 900,
              fontSize: 42,
              color: '#FFE600',
              letterSpacing: 3,
              textShadow: '0 4px 12px rgba(0,0,0,0.85)',
            }}
          >
            7 SAAL NAHI! ❌
          </div>
          <div
            style={{
              fontFamily: '"Arial Black", Impact, sans-serif',
              fontWeight: 900,
              fontSize: 84,
              color: '#0B2E1E',
              background: 'linear-gradient(135deg, #00FF88, #B9FF3B)',
              border: '6px solid #FFFFFF',
              borderRadius: 34,
              padding: '18px 44px',
              boxShadow: '0 16px 45px rgba(0,255,136,0.55)',
            }}
          >
            Sirf 2-3 DIN! ✅
          </div>
        </div>
      )}

      {/* Cut transition energy flash */}
      {flashOpacity > 0.01 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: frame >= 732 && frame <= 740 ? '#B9FF3B' : '#FFFFFF',
            opacity: flashOpacity,
            pointerEvents: 'none',
            zIndex: 50,
          }}
        />
      )}
    </>
  );
};
