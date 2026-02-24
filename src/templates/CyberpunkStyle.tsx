import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
} from 'remotion';

const fontFamily = 'Noto Sans CJK SC, Noto Sans SC, -apple-system, sans-serif';

export const CyberpunkStyle: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const flicker = Math.sin(frame * 0.3) * 0.1 + 0.9;
  const scanline = (frame * 3) % 1080;

  const products = [
    { name: 'iPhone 15 Pro', price: 7899, drop: '-21%', emoji: '📱' },
    { name: 'AirPods Pro', price: 1399, drop: '-30%', emoji: '🎧' },
    { name: 'MacBook Air', price: 7299, drop: '-19%', emoji: '💻' },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: '#050510', fontFamily, overflow: 'hidden' }}>

      {/* 扫描线效果 */}
      <div
        style={{
          position: 'absolute',
          width: '100%',
          height: 3,
          top: scanline,
          background: 'rgba(0, 255, 255, 0.15)',
          pointerEvents: 'none',
          zIndex: 99,
        }}
      />

      {/* 网格地面 */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          width: '100%',
          height: '40%',
          background: `
            linear-gradient(
              to bottom,
              transparent 0%,
              rgba(0,255,255,0.05) 100%
            )
          `,
          backgroundImage: `
            linear-gradient(rgba(0,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,255,255,0.1) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
          transform: 'perspective(500px) rotateX(60deg)',
          transformOrigin: 'bottom center',
        }}
      />

      {/* 霓虹光晕左 */}
      <div
        style={{
          position: 'absolute',
          top: '30%',
          left: '-5%',
          width: 400,
          height: 400,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255, 0, 128, 0.3), transparent 70%)',
          filter: 'blur(60px)',
          opacity: flicker,
        }}
      />

      {/* 霓虹光晕右 */}
      <div
        style={{
          position: 'absolute',
          top: '30%',
          right: '-5%',
          width: 400,
          height: 400,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0, 255, 255, 0.3), transparent 70%)',
          filter: 'blur(60px)',
          opacity: flicker,
        }}
      />

      {/* 标题 */}
      <div
        style={{
          position: 'absolute',
          top: '8%',
          width: '100%',
          textAlign: 'center',
          opacity: spring({ frame, fps, config: { damping: 80 } }),
        }}
      >
        <div
          style={{
            fontSize: 28,
            color: '#00ffff',
            letterSpacing: 12,
            marginBottom: 10,
            textShadow: '0 0 20px #00ffff',
          }}
        >
          WHEN2BUY SYSTEM v2.0
        </div>
        <div
          style={{
            fontSize: 100,
            fontWeight: 900,
            color: '#fff',
            textShadow: `
              0 0 20px rgba(0, 255, 255, 0.8),
              0 0 60px rgba(0, 255, 255, 0.4),
              0 0 100px rgba(0, 255, 255, 0.2)
            `,
            letterSpacing: 4,
          }}
        >
          价格预警
        </div>
        <div
          style={{
            fontSize: 28,
            color: '#ff0080',
            letterSpacing: 6,
            textShadow: '0 0 20px #ff0080',
          }}
        >
          ⚡ PRICE ALERT ACTIVATED ⚡
        </div>
      </div>

      {/* 产品列表 */}
      <div
        style={{
          position: 'absolute',
          top: '38%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '85%',
        }}
      >
        {products.map((p, i) => {
          const prog = spring({ frame: frame - (40 + i * 12), fps, config: { damping: 60 } });
          const glowColor = i % 2 === 0 ? '#00ffff' : '#ff0080';

          return (
            <div
              key={i}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '22px 40px',
                marginBottom: 20,
                background: 'rgba(0, 20, 40, 0.8)',
                border: `1px solid ${glowColor}44`,
                borderLeft: `4px solid ${glowColor}`,
                boxShadow: `
                  inset 0 0 30px ${glowColor}11,
                  0 0 20px ${glowColor}22
                `,
                opacity: prog,
                transform: `translateX(${interpolate(prog, [0, 1], [-120, 0])}px)`,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 20, flex: 1 }}>
                <div style={{ fontSize: 50 }}>{p.emoji}</div>
                <div>
                  <div style={{ fontSize: 36, color: '#e0e0e0', fontWeight: 700 }}>
                    {p.name}
                  </div>
                  <div style={{ fontSize: 22, color: glowColor, marginTop: 4 }}>
                    ▶ DEAL DETECTED
                  </div>
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div
                  style={{
                    fontSize: 60,
                    fontWeight: 900,
                    color: glowColor,
                    textShadow: `0 0 20px ${glowColor}`,
                  }}
                >
                  ¥{p.price}
                </div>
                <div
                  style={{
                    fontSize: 28,
                    color: '#00ff88',
                    fontWeight: 700,
                    textShadow: '0 0 10px #00ff88',
                  }}
                >
                  {p.drop} 💹
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* 底部状态栏 */}
      <div
        style={{
          position: 'absolute',
          bottom: '6%',
          width: '100%',
          textAlign: 'center',
          opacity: spring({ frame: frame - 90, fps, config: { damping: 80 } }),
        }}
      >
        <div
          style={{
            fontSize: 26,
            color: '#00ffff',
            letterSpacing: 6,
            textShadow: '0 0 15px #00ffff',
          }}
        >
          [ SYSTEM: OPTIMAL PURCHASE WINDOW CONFIRMED ]
        </div>
      </div>
    </AbsoluteFill>
  );
};
