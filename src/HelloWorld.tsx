import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
} from 'remotion';

// 加载中文字体
const fontFamily = 'Noto Sans CJK SC, Noto Sans SC, -apple-system, sans-serif';

export const HelloWorld: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // 动画阶段
  const titleProgress = spring({
    frame: frame - 0,
    fps,
    config: {
      damping: 100,
    },
  });

  const priceProgress = spring({
    frame: frame - 30,
    fps,
    config: {
      damping: 80,
    },
  });

  const compareProgress = spring({
    frame: frame - 60,
    fps,
    config: {
      damping: 60,
    },
  });

  // 价格数据
  const products = [
    { name: 'iPhone 15 Pro', oldPrice: 9999, newPrice: 7899, saved: 2100 },
    { name: 'AirPods Pro', oldPrice: 1999, newPrice: 1399, saved: 600 },
    { name: 'MacBook Air', oldPrice: 8999, newPrice: 7299, saved: 1700 },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: '#0f172a', fontFamily }}>
      {/* 背景渐变 */}
      <div
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          background: 'radial-gradient(circle at 30% 50%, rgba(59, 130, 246, 0.1), transparent 50%)',
        }}
      />

      {/* 标题 */}
      <div
        style={{
          position: 'absolute',
          top: '10%',
          width: '100%',
          textAlign: 'center',
          opacity: titleProgress,
          transform: `translateY(${interpolate(titleProgress, [0, 1], [-50, 0])}px)`,
        }}
      >
        <h1
          style={{
            fontSize: 120,
            fontWeight: 'bold',
            color: '#fff',
            margin: 0,
            textShadow: '0 0 40px rgba(59, 130, 246, 0.5)',
          }}
        >
          When<span style={{ color: '#3b82f6' }}>2</span>Buy
        </h1>
        <p
          style={{
            fontSize: 40,
            color: '#94a3b8',
            marginTop: 20,
          }}
        >
          发现最优价格 💰
        </p>
      </div>

      {/* 价格对比卡片 */}
      <div
        style={{
          position: 'absolute',
          top: '35%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '85%',
          display: 'flex',
          flexDirection: 'column',
          gap: 30,
          opacity: priceProgress,
        }}
      >
        {products.map((product, index) => {
          const itemProgress = spring({
            frame: frame - (60 + index * 10),
            fps,
            config: {
              damping: 70,
            },
          });

          return (
            <div
              key={product.name}
              style={{
                background: 'rgba(30, 41, 59, 0.8)',
                borderRadius: 20,
                padding: '30px 40px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(59, 130, 246, 0.2)',
                opacity: itemProgress,
                transform: `translateX(${interpolate(itemProgress, [0, 1], [-100, 0])}px)`,
              }}
            >
              <div style={{ flex: 1 }}>
                <h2
                  style={{
                    fontSize: 48,
                    color: '#fff',
                    margin: 0,
                    fontWeight: 600,
                  }}
                >
                  {product.name}
                </h2>
              </div>

              <div style={{ display: 'flex', gap: 40, alignItems: 'center' }}>
                <div style={{ textAlign: 'right' }}>
                  <div
                    style={{
                      fontSize: 32,
                      color: '#94a3b8',
                      textDecoration: 'line-through',
                    }}
                  >
                    ¥{product.oldPrice}
                  </div>
                  <div
                    style={{
                      fontSize: 56,
                      color: '#3b82f6',
                      fontWeight: 'bold',
                    }}
                  >
                    ¥{product.newPrice}
                  </div>
                </div>

                <div
                  style={{
                    background: 'linear-gradient(135deg, #10b981, #059669)',
                    padding: '15px 30px',
                    borderRadius: 15,
                    boxShadow: '0 0 30px rgba(16, 185, 129, 0.3)',
                  }}
                >
                  <div style={{ fontSize: 28, color: '#fff', fontWeight: 'bold' }}>
                    省 ¥{product.saved}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* 底部 CTA */}
      <div
        style={{
          position: 'absolute',
          bottom: '8%',
          width: '100%',
          textAlign: 'center',
          opacity: compareProgress,
          transform: `scale(${interpolate(compareProgress, [0, 1], [0.8, 1])})`,
        }}
      >
        <div
          style={{
            fontSize: 48,
            color: '#fff',
            fontWeight: 'bold',
            background: 'linear-gradient(90deg, #3b82f6, #8b5cf6)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          立即开始比价 →
        </div>
      </div>
    </AbsoluteFill>
  );
};
