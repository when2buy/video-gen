import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
} from 'remotion';

const fontFamily = 'Noto Sans CJK SC, Noto Sans SC, -apple-system, sans-serif';

export const BusinessStyle: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleProgress = spring({ frame: frame - 0, fps, config: { damping: 100 } });
  const subtitleProgress = spring({ frame: frame - 10, fps, config: { damping: 100 } });

  const products = [
    { name: 'iPhone 15 Pro 256GB', oldPrice: 9999, newPrice: 7899 },
    { name: 'AirPods Pro 2', oldPrice: 1999, newPrice: 1399 },
    { name: 'MacBook Air M2', oldPrice: 8999, newPrice: 7299 },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: '#0a0a0a', fontFamily }}>

      {/* 网格背景 */}
      <div
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          backgroundImage: [
            'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px)',
            'linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
          ].join(', '),
          backgroundSize: '50px 50px',
          opacity: 0.5,
        }}
      />

      {/* 渐变光晕 */}
      <div
        style={{
          position: 'absolute',
          top: '20%',
          left: '50%',
          width: 800,
          height: 800,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(59, 130, 246, 0.15), transparent 70%)',
          transform: 'translate(-50%, -50%)',
          filter: 'blur(80px)',
        }}
      />

      {/* Logo 标题 */}
      <div
        style={{
          position: 'absolute',
          top: '8%',
          left: '50%',
          transform: 'translateX(-50%)',
          opacity: titleProgress,
        }}
      >
        <div style={{ textAlign: 'center' }}>
          <div
            style={{
              fontSize: 100,
              fontWeight: 700,
              color: '#fff',
              letterSpacing: 2,
              marginBottom: 15,
            }}
          >
            When<span style={{ color: '#3b82f6' }}>2</span>Buy
          </div>
          <div
            style={{
              fontSize: 28,
              color: '#888',
              fontWeight: 300,
              letterSpacing: 8,
            }}
          >
            Smart Price Intelligence
          </div>
        </div>
      </div>

      {/* 分隔线 */}
      <div
        style={{
          position: 'absolute',
          top: '22%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: interpolate(subtitleProgress, [0, 1], [0, 600]),
          height: 2,
          background: 'linear-gradient(90deg, transparent, #3b82f6, transparent)',
        }}
      />

      {/* 价格对比表格 */}
      <div
        style={{
          position: 'absolute',
          top: '32%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '85%',
          maxWidth: 1200,
        }}
      >
        {/* 表头 */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '2fr 1fr 1fr 1fr',
            padding: '20px 30px',
            borderBottom: '1px solid rgba(255,255,255,0.1)',
            opacity: spring({ frame: frame - 30, fps, config: { damping: 80 } }),
          }}
        >
          {['产品', '市场价', '优惠价', '节省'].map((header, i) => (
            <div
              key={i}
              style={{
                fontSize: 24,
                color: '#666',
                fontWeight: 600,
                textAlign: i === 0 ? 'left' : 'center',
                letterSpacing: 2,
              }}
            >
              {header}
            </div>
          ))}
        </div>

        {/* 数据行 */}
        {products.map((product, index) => {
          const rowFrame = frame - (40 + index * 8);
          const rowProgress = spring({ frame: rowFrame, fps, config: { damping: 70 } });
          const saved = product.oldPrice - product.newPrice;
          const savingPercent = Math.round((saved / product.oldPrice) * 100);

          return (
            <div
              key={index}
              style={{
                display: 'grid',
                gridTemplateColumns: '2fr 1fr 1fr 1fr',
                padding: '25px 30px',
                borderBottom: '1px solid rgba(255,255,255,0.05)',
                background: index % 2 === 0 ? 'rgba(255,255,255,0.02)' : 'transparent',
                opacity: rowProgress,
                transform: `translateX(${interpolate(rowProgress, [0, 1], [-50, 0])}px)`,
              }}
            >
              <div style={{ fontSize: 32, color: '#fff', fontWeight: 600 }}>
                {product.name}
              </div>
              <div style={{ fontSize: 28, color: '#888', textAlign: 'center' }}>
                ¥{product.oldPrice.toLocaleString()}
              </div>
              <div style={{ fontSize: 36, color: '#3b82f6', fontWeight: 700, textAlign: 'center' }}>
                ¥{product.newPrice.toLocaleString()}
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 32, color: '#10b981', fontWeight: 700 }}>
                  ¥{saved.toLocaleString()}
                </div>
                <div style={{ fontSize: 20, color: '#059669', marginTop: 4 }}>
                  -{savingPercent}%
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* 总节省 */}
      <div
        style={{
          position: 'absolute',
          bottom: '12%',
          left: '50%',
          transform: 'translateX(-50%)',
          textAlign: 'center',
          opacity: spring({ frame: frame - 80, fps, config: { damping: 80 } }),
        }}
      >
        <div style={{ fontSize: 28, color: '#888', marginBottom: 10 }}>TOTAL SAVINGS</div>
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: 10 }}>
          <div style={{ fontSize: 48, color: '#10b981', fontWeight: 700 }}>¥</div>
          <div style={{ fontSize: 96, color: '#10b981', fontWeight: 700 }}>4,400</div>
        </div>
      </div>

      {/* 底部标语 */}
      <div
        style={{
          position: 'absolute',
          bottom: '5%',
          width: '100%',
          textAlign: 'center',
          fontSize: 24,
          color: '#555',
          letterSpacing: 4,
          opacity: spring({ frame: frame - 100, fps, config: { damping: 80 } }),
        }}
      >
        DATA-DRIVEN PRICE OPTIMIZATION
      </div>
    </AbsoluteFill>
  );
};
