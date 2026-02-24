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

export const XiaoHongShuStyle: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: '#fff5f5', fontFamily }}>
      {/* 背景装饰 - 粉色圆点 */}
      <div style={{ position: 'absolute', width: '100%', height: '100%', overflow: 'hidden' }}>
        {[...Array(20)].map((_, i) => {
          const size = 50 + (i % 3) * 30;
          const x = (i * 97) % 100;
          const y = (i * 73) % 100;
          const delay = i * 2;
          const scale = spring({
            frame: frame - delay,
            fps,
            config: { damping: 20 },
          });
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
                background: `rgba(255, ${100 + i * 5}, ${150 + i * 3}, 0.15)`,
                transform: `scale(${scale})`,
              }}
            />
          );
        })}
      </div>

      {/* 标题区域 */}
      <Sequence from={0} durationInFrames={150}>
        <div
          style={{
            position: 'absolute',
            top: '12%',
            width: '100%',
            textAlign: 'center',
            opacity: spring({ frame, fps, config: { damping: 100 } }),
          }}
        >
          <div
            style={{
              fontSize: 80,
              fontWeight: 900,
              background: 'linear-gradient(135deg, #ff6b9d 0%, #ffc371 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              marginBottom: 10,
            }}
          >
            🔥 今日超值好物
          </div>
          <div
            style={{
              fontSize: 36,
              color: '#666',
              fontWeight: 500,
            }}
          >
            姐妹们冲！这价格不买就亏了～
          </div>
        </div>
      </Sequence>

      {/* 产品卡片 */}
      <Sequence from={20} durationInFrames={130}>
        {[
          { name: 'iPhone 15 Pro', emoji: '📱', oldPrice: 9999, newPrice: 7899, tag: '史低价' },
          { name: 'AirPods Pro', emoji: '🎧', oldPrice: 1999, newPrice: 1399, tag: '超划算' },
          { name: 'MacBook Air', emoji: '💻', oldPrice: 8999, newPrice: 7299, tag: '必入' },
        ].map((product, index) => {
          const itemFrame = frame - (30 + index * 15);
          const progress = spring({
            frame: itemFrame,
            fps,
            config: { damping: 60 },
          });
          const rotate = interpolate(progress, [0, 1], [-5, 0]);
          
          return (
            <div
              key={index}
              style={{
                position: 'absolute',
                left: '50%',
                top: `${32 + index * 20}%`,
                transform: `translateX(-50%) rotate(${rotate}deg) scale(${progress})`,
                width: '80%',
                maxWidth: 900,
                background: 'white',
                borderRadius: 30,
                padding: '25px 35px',
                boxShadow: '0 10px 40px rgba(255, 107, 157, 0.2)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                opacity: progress,
              }}
            >
              {/* 左侧 */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
                <div style={{ fontSize: 60 }}>{product.emoji}</div>
                <div>
                  <div style={{ fontSize: 42, fontWeight: 700, color: '#333' }}>
                    {product.name}
                  </div>
                  <div
                    style={{
                      display: 'inline-block',
                      marginTop: 8,
                      padding: '6px 16px',
                      background: 'linear-gradient(135deg, #ff6b9d, #ffc371)',
                      borderRadius: 20,
                      fontSize: 22,
                      color: 'white',
                      fontWeight: 700,
                    }}
                  >
                    #{product.tag}
                  </div>
                </div>
              </div>

              {/* 右侧价格 */}
              <div style={{ textAlign: 'right' }}>
                <div
                  style={{
                    fontSize: 28,
                    color: '#999',
                    textDecoration: 'line-through',
                    marginBottom: 5,
                  }}
                >
                  ¥{product.oldPrice}
                </div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
                  <div style={{ fontSize: 32, color: '#ff6b9d', fontWeight: 700 }}>¥</div>
                  <div style={{ fontSize: 64, color: '#ff6b9d', fontWeight: 900 }}>
                    {product.newPrice}
                  </div>
                </div>
                <div
                  style={{
                    marginTop: 8,
                    fontSize: 24,
                    color: '#10b981',
                    fontWeight: 700,
                  }}
                >
                  省¥{product.oldPrice - product.newPrice} 💰
                </div>
              </div>
            </div>
          );
        })}
      </Sequence>

      {/* 底部CTA */}
      <Sequence from={100} durationInFrames={50}>
        <div
          style={{
            position: 'absolute',
            bottom: '10%',
            width: '100%',
            textAlign: 'center',
            opacity: spring({ frame: frame - 100, fps, config: { damping: 80 } }),
          }}
        >
          <div
            style={{
              display: 'inline-block',
              padding: '20px 60px',
              background: 'linear-gradient(135deg, #ff6b9d, #ffc371)',
              borderRadius: 50,
              fontSize: 44,
              color: 'white',
              fontWeight: 900,
              boxShadow: '0 10px 30px rgba(255, 107, 157, 0.4)',
              cursor: 'pointer',
            }}
          >
            立即抢购 → 
          </div>
          <div style={{ marginTop: 15, fontSize: 24, color: '#999' }}>
            限时优惠，手慢无！⏰
          </div>
        </div>
      </Sequence>
    </AbsoluteFill>
  );
};
