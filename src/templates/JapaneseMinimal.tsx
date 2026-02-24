import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
} from 'remotion';

const fontFamily = 'Noto Sans CJK SC, Noto Sans SC, -apple-system, sans-serif';

export const JapaneseMinimal: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const lineWidth = interpolate(
    spring({ frame: frame - 10, fps, config: { damping: 80 } }),
    [0, 1],
    [0, 1400]
  );

  const products = [
    { name: 'iPhone 15 Pro', jp: 'アイフォン', price: 7899, original: 9999 },
    { name: 'AirPods Pro', jp: 'エアポッズ', price: 1399, original: 1999 },
    { name: 'MacBook Air', jp: 'マックブック', price: 7299, original: 8999 },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: '#fafaf7', fontFamily }}>

      {/* 顶部红线装饰 */}
      <div
        style={{
          position: 'absolute',
          top: '15%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: lineWidth,
          height: 2,
          background: '#c8102e',
        }}
      />

      {/* 主标题 */}
      <div
        style={{
          position: 'absolute',
          top: '8%',
          left: '12%',
          opacity: spring({ frame, fps, config: { damping: 100 } }),
        }}
      >
        <div
          style={{
            fontSize: 30,
            color: '#c8102e',
            letterSpacing: 8,
            marginBottom: 12,
            fontWeight: 400,
          }}
        >
          W H E N 2 B U Y
        </div>
        <div
          style={{
            fontSize: 96,
            fontWeight: 700,
            color: '#1a1a1a',
            letterSpacing: 2,
            lineHeight: 1.1,
          }}
        >
          最佳<br />购入时机
        </div>
      </div>

      {/* 右侧日文装饰 */}
      <div
        style={{
          position: 'absolute',
          top: '8%',
          right: '10%',
          opacity: interpolate(
            spring({ frame: frame - 20, fps, config: { damping: 80 } }),
            [0, 1],
            [0, 0.15]
          ),
          writingMode: 'vertical-rl' as const,
          fontSize: 120,
          color: '#1a1a1a',
          letterSpacing: 8,
          fontWeight: 300,
        }}
      >
        価格比較
      </div>

      {/* 产品列表 */}
      <div
        style={{
          position: 'absolute',
          top: '42%',
          left: '12%',
          right: '12%',
        }}
      >
        {products.map((p, i) => {
          const prog = spring({ frame: frame - (50 + i * 10), fps, config: { damping: 70 } });
          const saving = p.original - p.price;

          return (
            <div
              key={i}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                paddingTop: 28,
                paddingBottom: 28,
                borderBottom: i < products.length - 1 ? '1px solid #ddd' : 'none',
                opacity: prog,
                transform: `translateY(${interpolate(prog, [0, 1], [20, 0])}px)`,
              }}
            >
              <div>
                <div style={{ fontSize: 16, color: '#999', letterSpacing: 4, marginBottom: 6 }}>
                  {p.jp}
                </div>
                <div style={{ fontSize: 46, fontWeight: 600, color: '#1a1a1a' }}>
                  {p.name}
                </div>
              </div>

              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: 24, color: '#bbb', textDecoration: 'line-through', marginBottom: 4 }}>
                  ¥{p.original.toLocaleString()}
                </div>
                <div style={{ fontSize: 64, fontWeight: 700, color: '#c8102e' }}>
                  ¥{p.price.toLocaleString()}
                </div>
                <div style={{ fontSize: 22, color: '#888', marginTop: 4 }}>
                  節省 ¥{saving.toLocaleString()}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* 底部装饰 */}
      <div
        style={{
          position: 'absolute',
          bottom: '8%',
          left: '12%',
          opacity: spring({ frame: frame - 100, fps, config: { damping: 80 } }),
        }}
      >
        <div style={{ fontSize: 22, color: '#aaa', letterSpacing: 6 }}>
          DATA UPDATED DAILY  ·  最佳価格をお届けします
        </div>
      </div>
    </AbsoluteFill>
  );
};
