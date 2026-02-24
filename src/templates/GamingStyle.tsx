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

export const GamingStyle: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const xpBar = interpolate(
    spring({ frame: frame - 60, fps, config: { damping: 50 } }),
    [0, 1],
    [0, 78]
  );

  const products = [
    { name: 'iPhone 15 Pro', rarity: 'LEGENDARY', price: 7899, saving: 2100, stars: 5 },
    { name: 'AirPods Pro', rarity: 'EPIC', price: 1399, saving: 600, stars: 4 },
    { name: 'MacBook Air', rarity: 'LEGENDARY', price: 7299, saving: 1700, stars: 5 },
  ];

  const rarityColors: Record<string, string> = {
    LEGENDARY: '#ff8c00',
    EPIC: '#9b59b6',
    RARE: '#3498db',
  };

  return (
    <AbsoluteFill style={{ backgroundColor: '#0d1117', fontFamily, overflow: 'hidden' }}>

      {/* 背景粒子 */}
      {[...Array(30)].map((_, i) => {
        const x = (i * 137.5) % 100;
        const y = (i * 79.3) % 100;
        const size = 1 + (i % 3);
        const blink = Math.sin(frame * 0.05 + i) * 0.5 + 0.5;
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: `${x}%`,
              top: `${y}%`,
              width: size,
              height: size,
              borderRadius: '50%',
              background: '#00ff88',
              opacity: blink * 0.4,
            }}
          />
        );
      })}

      {/* 顶部 HUD */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '15%',
          background: 'linear-gradient(to bottom, rgba(0,255,136,0.05), transparent)',
          borderBottom: '1px solid rgba(0,255,136,0.2)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 60px',
          opacity: spring({ frame, fps, config: { damping: 100 } }),
        }}
      >
        <div>
          <div style={{ fontSize: 18, color: '#00ff88', letterSpacing: 4 }}>PLAYER: WHEN2BUY</div>
          <div style={{ fontSize: 36, fontWeight: 900, color: '#fff' }}>价格猎手模式</div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: 18, color: '#888', letterSpacing: 2, marginBottom: 6 }}>
            SAVINGS PROGRESS
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div
              style={{
                width: 300,
                height: 12,
                background: 'rgba(255,255,255,0.1)',
                borderRadius: 6,
                overflow: 'hidden',
                border: '1px solid rgba(0,255,136,0.3)',
              }}
            >
              <div
                style={{
                  width: `${xpBar}%`,
                  height: '100%',
                  background: 'linear-gradient(90deg, #00ff88, #00d4ff)',
                  boxShadow: '0 0 10px #00ff88',
                }}
              />
            </div>
            <div style={{ fontSize: 20, color: '#00ff88', fontWeight: 700 }}>
              {Math.round(xpBar)}%
            </div>
          </div>
        </div>
      </div>

      {/* 产品卡片 */}
      <div
        style={{
          position: 'absolute',
          top: '20%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '88%',
        }}
      >
        {products.map((p, i) => {
          const prog = spring({ frame: frame - (25 + i * 10), fps, config: { damping: 55 } });
          const color = rarityColors[p.rarity] || '#3498db';
          const glowPulse = Math.sin(frame * 0.08 + i) * 0.3 + 0.7;

          return (
            <div
              key={i}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '24px 36px',
                marginBottom: 20,
                background: `linear-gradient(135deg, rgba(${
                  i === 0 ? '255,140,0' : i === 1 ? '155,89,182' : '255,140,0'
                }, 0.08), rgba(13,17,23,0.95))`,
                border: `1px solid ${color}55`,
                borderLeft: `5px solid ${color}`,
                boxShadow: `0 0 ${glowPulse * 30}px ${color}22`,
                opacity: prog,
                transform: `scale(${interpolate(prog, [0, 1], [0.9, 1])}) translateX(${interpolate(prog, [0, 1], [-80, 0])}px)`,
              }}
            >
              {/* 稀有度标签 */}
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    display: 'inline-block',
                    padding: '4px 14px',
                    background: color,
                    borderRadius: 4,
                    fontSize: 18,
                    color: '#000',
                    fontWeight: 900,
                    letterSpacing: 3,
                    marginBottom: 10,
                  }}
                >
                  ★ {p.rarity}
                </div>
                <div style={{ fontSize: 44, fontWeight: 700, color: '#e8e8e8' }}>
                  {p.name}
                </div>
                <div style={{ marginTop: 8, display: 'flex', gap: 4 }}>
                  {[...Array(5)].map((_, si) => (
                    <span key={si} style={{ fontSize: 22, opacity: si < p.stars ? 1 : 0.2 }}>★</span>
                  ))}
                </div>
              </div>

              {/* 价格 */}
              <div style={{ textAlign: 'right' }}>
                <div
                  style={{
                    fontSize: 62,
                    fontWeight: 900,
                    color,
                    textShadow: `0 0 20px ${color}88`,
                  }}
                >
                  ¥{p.price.toLocaleString()}
                </div>
                <div
                  style={{
                    fontSize: 28,
                    color: '#00ff88',
                    fontWeight: 700,
                    textShadow: '0 0 10px #00ff88',
                  }}
                >
                  +{p.saving.toLocaleString()} 金币 💎
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* 底部 */}
      <Sequence from={110} durationInFrames={40}>
        <div
          style={{
            position: 'absolute',
            bottom: '6%',
            width: '100%',
            textAlign: 'center',
            opacity: spring({ frame: frame - 110, fps, config: { damping: 80 } }),
          }}
        >
          <div
            style={{
              display: 'inline-block',
              padding: '16px 50px',
              background: 'linear-gradient(90deg, #00ff88, #00d4ff)',
              borderRadius: 8,
              fontSize: 36,
              fontWeight: 900,
              color: '#000',
              letterSpacing: 4,
            }}
          >
            ▶ 立即出手 CLAIM DEAL
          </div>
        </div>
      </Sequence>
    </AbsoluteFill>
  );
};
