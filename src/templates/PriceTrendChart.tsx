import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
} from 'remotion';

const fontFamily = 'Noto Sans CJK SC, Noto Sans SC, -apple-system, sans-serif';

export const PriceTrendChart: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const priceData = [
    { day: '周一', price: 9999 },
    { day: '周二', price: 9899 },
    { day: '周三', price: 9599 },
    { day: '周四', price: 9299 },
    { day: '周五', price: 8899 },
    { day: '周六', price: 8499 },
    { day: '周日', price: 7899 },
  ];

  const maxPrice = Math.max(...priceData.map(d => d.price));
  const minPrice = Math.min(...priceData.map(d => d.price));
  const priceRange = maxPrice - minPrice;

  const chartProgress = spring({ frame: frame - 30, fps, config: { damping: 60 } });

  // Build polyline points incrementally
  const visiblePoints = priceData
    .map((d, i) => {
      const threshold = i / (priceData.length - 1);
      if (chartProgress < threshold) return null;
      const x = (i / (priceData.length - 1)) * 100;
      const y = ((maxPrice - d.price) / priceRange) * 100;
      return `${x}%,${y}%`;
    })
    .filter(Boolean)
    .join(' ');

  return (
    <AbsoluteFill style={{ backgroundColor: '#f8fafc', fontFamily }}>

      {/* 标题 */}
      <div
        style={{
          position: 'absolute',
          top: '8%',
          width: '100%',
          textAlign: 'center',
          opacity: spring({ frame, fps, config: { damping: 100 } }),
        }}
      >
        <div style={{ fontSize: 70, fontWeight: 900, color: '#1e293b', marginBottom: 10 }}>
          📉 iPhone 15 Pro 价格走势
        </div>
        <div style={{ fontSize: 32, color: '#64748b', fontWeight: 500 }}>
          7日实时监控 · 帮你抓住最佳入手时机
        </div>
      </div>

      {/* 图表区域 */}
      <div
        style={{
          position: 'absolute',
          top: '25%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '85%',
          height: '50%',
          background: 'white',
          borderRadius: 30,
          padding: 40,
          boxShadow: '0 20px 60px rgba(0,0,0,0.1)',
        }}
      >
        {/* Y轴标签 */}
        <div
          style={{
            position: 'absolute',
            left: 10,
            top: 40,
            bottom: 60,
            width: 80,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          {[maxPrice, Math.round((maxPrice + minPrice) / 2), minPrice].map((price, i) => (
            <div key={i} style={{ fontSize: 20, color: '#94a3b8', textAlign: 'right' }}>
              ¥{price}
            </div>
          ))}
        </div>

        {/* SVG 图表 */}
        <svg
          style={{
            position: 'absolute',
            left: 120,
            top: 40,
            width: 'calc(100% - 160px)',
            height: 'calc(100% - 120px)',
          }}
        >
          <defs>
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#ef4444" />
              <stop offset="100%" stopColor="#10b981" />
            </linearGradient>
          </defs>

          {/* 网格线 */}
          {[0, 1, 2, 3, 4].map((i) => (
            <line
              key={i}
              x1="0"
              y1={`${i * 25}%`}
              x2="100%"
              y2={`${i * 25}%`}
              stroke="#e2e8f0"
              strokeWidth="1"
              strokeDasharray="5,5"
            />
          ))}

          {/* 折线 */}
          {visiblePoints && (
            <polyline
              points={visiblePoints}
              fill="none"
              stroke="url(#lineGradient)"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}

          {/* 数据点 */}
          {priceData.map((d, i) => {
            const x = (i / (priceData.length - 1)) * 100;
            const y = ((maxPrice - d.price) / priceRange) * 100;
            const pointProgress = spring({
              frame: frame - (35 + i * 5),
              fps,
              config: { damping: 50 },
            });
            const r = pointProgress * 8;
            const isLast = i === priceData.length - 1;

            return (
              <g key={i}>
                <circle
                  cx={`${x}%`}
                  cy={`${y}%`}
                  r={r}
                  fill="white"
                  stroke={isLast ? '#10b981' : '#3b82f6'}
                  strokeWidth="3"
                />
                {pointProgress > 0.8 && (
                  <text
                    x={`${x}%`}
                    y={`${Math.max(y - 6, 5)}%`}
                    textAnchor="middle"
                    fontSize="18"
                    fontWeight="700"
                    fill={isLast ? '#10b981' : '#3b82f6'}
                  >
                    ¥{d.price}
                  </text>
                )}
              </g>
            );
          })}
        </svg>

        {/* X轴标签 */}
        <div
          style={{
            position: 'absolute',
            left: 120,
            bottom: 10,
            width: 'calc(100% - 160px)',
            display: 'flex',
            justifyContent: 'space-between',
          }}
        >
          {priceData.map((d, i) => (
            <div
              key={i}
              style={{
                fontSize: 20,
                color: '#64748b',
                fontWeight: 600,
                opacity: spring({ frame: frame - (40 + i * 3), fps, config: { damping: 60 } }),
              }}
            >
              {d.day}
            </div>
          ))}
        </div>
      </div>

      {/* 统计卡片 */}
      <div
        style={{
          position: 'absolute',
          bottom: '8%',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          gap: 40,
          opacity: spring({ frame: frame - 90, fps, config: { damping: 80 } }),
        }}
      >
        {[
          { label: '最高价', value: `¥${maxPrice}`, color: '#ef4444' },
          { label: '最低价', value: `¥${minPrice}`, color: '#10b981' },
          { label: '降幅', value: `-¥${priceRange}`, color: '#3b82f6' },
        ].map((stat, i) => (
          <div
            key={i}
            style={{
              padding: '20px 40px',
              background: 'white',
              borderRadius: 20,
              textAlign: 'center',
              boxShadow: '0 10px 30px rgba(0,0,0,0.08)',
            }}
          >
            <div style={{ fontSize: 24, color: '#94a3b8', marginBottom: 8 }}>
              {stat.label}
            </div>
            <div style={{ fontSize: 44, fontWeight: 900, color: stat.color }}>
              {stat.value}
            </div>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
