import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Sequence,
} from 'remotion';

const fontFamily = 'Noto Sans CJK SC, Noto Sans SC, -apple-system, sans-serif';

export const FilmTrailer: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // 场景切换
  const scene = frame < 50 ? 0 : frame < 100 ? 1 : 2;

  const noise = Math.random() * 0.03;
  const shake = scene === 1 ? Math.sin(frame * 10) * 3 : 0;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#000',
        fontFamily,
        transform: `translate(${shake}px, ${shake * 0.5}px)`,
      }}
    >

      {/* 电影信箱格 */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          width: '100%',
          height: '13%',
          background: '#000',
          zIndex: 10,
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          width: '100%',
          height: '13%',
          background: '#000',
          zIndex: 10,
        }}
      />

      {/* 场景1: 开场 */}
      <Sequence from={0} durationInFrames={50}>
        <div
          style={{
            position: 'absolute',
            width: '100%',
            height: '100%',
            background: 'linear-gradient(135deg, #1a0a00, #000)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              textAlign: 'center',
              opacity: spring({ frame, fps, config: { damping: 60 } }),
              transform: `scale(${interpolate(
                spring({ frame, fps, config: { damping: 60 } }),
                [0, 1],
                [1.3, 1]
              )})`,
            }}
          >
            <div style={{ fontSize: 36, color: '#888', letterSpacing: 12, marginBottom: 20 }}>
              IN A WORLD OF OVERPRICING...
            </div>
            <div
              style={{
                fontSize: 36,
                color: '#888',
                letterSpacing: 10,
              }}
            >
              在这个价格虚高的时代...
            </div>
          </div>
        </div>
      </Sequence>

      {/* 场景2: 问题 */}
      <Sequence from={50} durationInFrames={50}>
        <div
          style={{
            position: 'absolute',
            width: '100%',
            height: '100%',
            background: 'linear-gradient(to right, #000, #1a0000)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-start',
            paddingLeft: '15%',
          }}
        >
          <div style={{ opacity: spring({ frame: frame - 50, fps, config: { damping: 70 } }) }}>
            <div style={{ fontSize: 32, color: '#ff4444', letterSpacing: 6, marginBottom: 20 }}>
              ¥9,999
            </div>
            <div
              style={{
                fontSize: 90,
                fontWeight: 900,
                color: '#fff',
                lineHeight: 1.1,
              }}
            >
              你多花了<br />
              <span style={{ color: '#ff4444' }}>多少钱？</span>
            </div>
          </div>
        </div>
      </Sequence>

      {/* 场景3: 解决方案 */}
      <Sequence from={100} durationInFrames={50}>
        <div
          style={{
            position: 'absolute',
            width: '100%',
            height: '100%',
            background: 'radial-gradient(ellipse at center, #0a1a0a, #000)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              textAlign: 'center',
              opacity: spring({ frame: frame - 100, fps, config: { damping: 80 } }),
            }}
          >
            {/* 降价数字 */}
            <div
              style={{
                fontSize: 44,
                color: '#00ff66',
                letterSpacing: 6,
                marginBottom: 20,
                textShadow: '0 0 30px #00ff66',
              }}
            >
              NOW: ¥7,899  SAVE ¥2,100
            </div>

            {/* 主标题 */}
            <div
              style={{
                fontSize: 130,
                fontWeight: 900,
                color: '#fff',
                letterSpacing: 4,
                textShadow: '0 5px 40px rgba(255,255,255,0.3)',
                lineHeight: 1,
              }}
            >
              When
            </div>
            <div
              style={{
                fontSize: 130,
                fontWeight: 900,
                color: '#00ff66',
                letterSpacing: 4,
                textShadow: '0 0 40px #00ff6688',
                lineHeight: 1,
              }}
            >
              2Buy
            </div>
          </div>
        </div>
      </Sequence>

      {/* 底部字幕 */}
      <div
        style={{
          position: 'absolute',
          bottom: '15%',
          width: '100%',
          textAlign: 'center',
          zIndex: 5,
          opacity: interpolate(frame, [130, 145], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
        }}
      >
        <div style={{ fontSize: 24, color: '#aaa', letterSpacing: 6 }}>
          COMING TO YOUR WALLET · 2026
        </div>
      </div>
    </AbsoluteFill>
  );
};
