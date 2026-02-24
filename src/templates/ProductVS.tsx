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

export const ProductVS: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const product1 = {
    name: 'iPhone 15 Pro',
    emoji: '📱',
    price: 7899,
    originalPrice: 9999,
    features: ['A17 Pro芯片', '钛金属设计', '48MP主摄'],
    color: '#3b82f6',
  };

  const product2 = {
    name: 'Samsung S24 Ultra',
    emoji: '📲',
    price: 8899,
    originalPrice: 10999,
    features: ['骁龙8Gen3', 'S Pen手写笔', '200MP主摄'],
    color: '#a855f7',
  };

  return (
    <AbsoluteFill style={{ fontFamily }}>
      {/* 分屏背景 */}
      <div style={{ position: 'absolute', width: '100%', height: '100%', display: 'flex' }}>
        <div
          style={{
            flex: 1,
            background: 'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)',
            transform: `translateX(${interpolate(
              spring({ frame, fps, config: { damping: 80 } }),
              [0, 1],
              [-100, 0]
            )}%)`,
          }}
        />
        <div
          style={{
            flex: 1,
            background: 'linear-gradient(135deg, #581c87 0%, #a855f7 100%)',
            transform: `translateX(${interpolate(
              spring({ frame, fps, config: { damping: 80 } }),
              [0, 1],
              [100, 0]
            )}%)`,
          }}
        />
      </div>

      {/* 中间 VS 标志 */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          transform: 'translate(-50%, -50%)',
          zIndex: 10,
        }}
      >
        <div
          style={{
            width: 200,
            height: 200,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #f59e0b, #ef4444)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 60px rgba(245, 158, 11, 0.5)',
            fontSize: 100,
            fontWeight: 900,
            color: 'white',
            transform: `scale(${spring({ frame: frame - 10, fps, config: { damping: 50 } })}) rotate(${
              interpolate(frame, [0, 150], [0, 360])
            }deg)`,
          }}
        >
          VS
        </div>
      </div>

      {/* 左侧产品 */}
      <Sequence from={20} durationInFrames={130}>
        <div
          style={{
            position: 'absolute',
            left: '12%',
            top: '50%',
            transform: `translateY(-50%) translateX(${interpolate(
              spring({ frame: frame - 20, fps, config: { damping: 70 } }),
              [0, 1],
              [-100, 0]
            )}%)`,
            width: '30%',
          }}
        >
          {/* 产品图标 */}
          <div
            style={{
              fontSize: 150,
              textAlign: 'center',
              marginBottom: 30,
              filter: 'drop-shadow(0 10px 30px rgba(0,0,0,0.3))',
            }}
          >
            {product1.emoji}
          </div>

          {/* 产品名 */}
          <div
            style={{
              fontSize: 48,
              fontWeight: 900,
              color: 'white',
              textAlign: 'center',
              marginBottom: 20,
              textShadow: '0 5px 15px rgba(0,0,0,0.3)',
            }}
          >
            {product1.name}
          </div>

          {/* 价格 */}
          <div style={{ textAlign: 'center', marginBottom: 30 }}>
            <div style={{ fontSize: 28, color: 'rgba(255,255,255,0.6)', textDecoration: 'line-through' }}>
              ¥{product1.originalPrice}
            </div>
            <div style={{ fontSize: 72, fontWeight: 900, color: '#fbbf24' }}>
              ¥{product1.price}
            </div>
          </div>

          {/* 特性列表 */}
          <div style={{ marginTop: 30 }}>
            {product1.features.map((feature, i) => (
              <div
                key={i}
                style={{
                  fontSize: 28,
                  color: 'white',
                  padding: '12px 20px',
                  marginBottom: 12,
                  background: 'rgba(255,255,255,0.15)',
                  borderRadius: 15,
                  backdropFilter: 'blur(10px)',
                  opacity: spring({ frame: frame - (35 + i * 5), fps, config: { damping: 60 } }),
                }}
              >
                ✓ {feature}
              </div>
            ))}
          </div>
        </div>
      </Sequence>

      {/* 右侧产品 */}
      <Sequence from={20} durationInFrames={130}>
        <div
          style={{
            position: 'absolute',
            right: '12%',
            top: '50%',
            transform: `translateY(-50%) translateX(${interpolate(
              spring({ frame: frame - 20, fps, config: { damping: 70 } }),
              [0, 1],
              [100, 0]
            )}%)`,
            width: '30%',
          }}
        >
          {/* 产品图标 */}
          <div
            style={{
              fontSize: 150,
              textAlign: 'center',
              marginBottom: 30,
              filter: 'drop-shadow(0 10px 30px rgba(0,0,0,0.3))',
            }}
          >
            {product2.emoji}
          </div>

          {/* 产品名 */}
          <div
            style={{
              fontSize: 48,
              fontWeight: 900,
              color: 'white',
              textAlign: 'center',
              marginBottom: 20,
              textShadow: '0 5px 15px rgba(0,0,0,0.3)',
            }}
          >
            {product2.name}
          </div>

          {/* 价格 */}
          <div style={{ textAlign: 'center', marginBottom: 30 }}>
            <div style={{ fontSize: 28, color: 'rgba(255,255,255,0.6)', textDecoration: 'line-through' }}>
              ¥{product2.originalPrice}
            </div>
            <div style={{ fontSize: 72, fontWeight: 900, color: '#fbbf24' }}>
              ¥{product2.price}
            </div>
          </div>

          {/* 特性列表 */}
          <div style={{ marginTop: 30 }}>
            {product2.features.map((feature, i) => (
              <div
                key={i}
                style={{
                  fontSize: 28,
                  color: 'white',
                  padding: '12px 20px',
                  marginBottom: 12,
                  background: 'rgba(255,255,255,0.15)',
                  borderRadius: 15,
                  backdropFilter: 'blur(10px)',
                  opacity: spring({ frame: frame - (35 + i * 5), fps, config: { damping: 60 } }),
                }}
              >
                ✓ {feature}
              </div>
            ))}
          </div>
        </div>
      </Sequence>

      {/* 顶部标题 */}
      <div
        style={{
          position: 'absolute',
          top: '8%',
          width: '100%',
          textAlign: 'center',
          opacity: spring({ frame, fps, config: { damping: 100 } }),
        }}
      >
        <div style={{ fontSize: 64, fontWeight: 900, color: 'white', textShadow: '0 5px 20px rgba(0,0,0,0.3)' }}>
          🔥 旗舰对决 · 你选哪个？
        </div>
      </div>

      {/* 底部价格差 */}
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
              padding: '20px 50px',
              background: 'rgba(255,255,255,0.2)',
              backdropFilter: 'blur(20px)',
              borderRadius: 30,
              fontSize: 36,
              color: 'white',
              fontWeight: 700,
            }}
          >
            iPhone 更划算 · 省 ¥{product2.price - product1.price} 💰
          </div>
        </div>
      </Sequence>
    </AbsoluteFill>
  );
};
