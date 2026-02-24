import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Sequence,
} from 'remotion';

const fontCJK = 'Noto Sans CJK SC, Noto Sans SC, sans-serif';
const fontMono = '"Courier New", "Consolas", monospace';

// Typing animation helper
const typeText = (text: string, frame: number, charsPerFrame = 1.5) => {
  const chars = Math.floor(frame * charsPerFrame);
  return text.slice(0, chars);
};

// Terminal line component
const TerminalLine: React.FC<{
  prefix?: string;
  text: string;
  frame: number;
  startFrame: number;
  color?: string;
  speed?: number;
}> = ({ prefix = '$', text, frame, startFrame, color = '#00ff88', speed = 2 }) => {
  const localFrame = frame - startFrame;
  if (localFrame < 0) return null;
  const typed = typeText(text, localFrame, speed);
  const cursor = localFrame < text.length / speed + 5 ? '█' : '';
  return (
    <div style={{ fontFamily: fontMono, fontSize: 32, marginBottom: 12, display: 'flex', gap: 12 }}>
      <span style={{ color: '#888' }}>{prefix}</span>
      <span style={{ color }}>{typed}{cursor}</span>
    </div>
  );
};

// Tofu block display
const TofuText: React.FC<{ frame: number; startFrame: number }> = ({ frame, startFrame }) => {
  const localFrame = frame - startFrame;
  if (localFrame < 0) return null;
  const opacity = interpolate(localFrame, [0, 10], [0, 1]);
  const shake = localFrame > 5 ? Math.sin(localFrame * 0.8) * 3 : 0;

  const tofuChars = ['□', '□', '□', '□', '□', '□', '□', '□'];

  return (
    <div style={{ opacity, transform: `translateX(${shake}px)` }}>
      <div style={{ fontSize: 28, color: '#888', fontFamily: fontMono, marginBottom: 8 }}>
        rendered output:
      </div>
      <div style={{ display: 'flex', gap: 4 }}>
        {tofuChars.map((c, i) => (
          <span
            key={i}
            style={{
              fontSize: 52,
              color: '#555',
              fontFamily: fontMono,
              display: 'inline-block',
              border: '2px solid #444',
              width: 48,
              height: 52,
              lineHeight: '52px',
              textAlign: 'center',
            }}
          >
            {c}
          </span>
        ))}
      </div>
      <div style={{ fontSize: 22, color: '#ff4444', marginTop: 8, fontFamily: fontMono }}>
        ↑ 中文变成了"豆腐块" (tofu boxes)
      </div>
    </div>
  );
};

// Fixed text display
const FixedText: React.FC<{ frame: number; startFrame: number }> = ({ frame, startFrame }) => {
  const localFrame = frame - startFrame;
  if (localFrame < 0) return null;
  const progress = spring({ frame: localFrame, fps: 30, config: { damping: 60 } });
  const opacity = interpolate(progress, [0, 1], [0, 1]);
  const scale = interpolate(progress, [0, 1], [0.8, 1]);

  return (
    <div style={{ opacity, transform: `scale(${scale})` }}>
      <div style={{ fontSize: 28, color: '#888', fontFamily: fontMono, marginBottom: 8 }}>
        rendered output:
      </div>
      <div
        style={{
          fontSize: 52,
          color: '#00ff88',
          fontFamily: fontCJK,
          fontWeight: 700,
          padding: '12px 24px',
          background: 'rgba(0,255,136,0.08)',
          borderRadius: 12,
          border: '2px solid rgba(0,255,136,0.3)',
          display: 'inline-block',
        }}
      >
        今日购入好时机 ✓
      </div>
      <div style={{ fontSize: 22, color: '#00ff88', marginTop: 8, fontFamily: fontMono }}>
        ✓ 中文字体渲染正常！
      </div>
    </div>
  );
};

export const FontFixTutorial: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Section timing
  const INTRO_START = 0;      // 0-40: title
  const PROBLEM_START = 40;   // 40-100: show problem
  const FIX_START = 100;      // 100-180: show fix commands
  const RESULT_START = 180;   // 180-240: show fixed result
  const OUTRO_START = 240;    // 240-270: CTA

  return (
    <AbsoluteFill style={{ backgroundColor: '#0d1117', fontFamily: fontCJK }}>
      {/* Scanline overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.15) 2px, rgba(0,0,0,0.15) 4px)',
          pointerEvents: 'none',
          zIndex: 10,
        }}
      />

      {/* Terminal window chrome */}
      <div
        style={{
          position: 'absolute',
          inset: 60,
          borderRadius: 16,
          border: '1px solid #30363d',
          background: '#0d1117',
          overflow: 'hidden',
          boxShadow: '0 0 80px rgba(0,255,136,0.06)',
        }}
      >
        {/* Title bar */}
        <div
          style={{
            height: 52,
            background: '#161b22',
            borderBottom: '1px solid #30363d',
            display: 'flex',
            alignItems: 'center',
            padding: '0 20px',
            gap: 10,
          }}
        >
          {['#ff5f57', '#febc2e', '#28c840'].map((c, i) => (
            <div key={i} style={{ width: 16, height: 16, borderRadius: '50%', background: c }} />
          ))}
          <div
            style={{
              marginLeft: 16,
              color: '#8b949e',
              fontSize: 24,
              fontFamily: fontMono,
            }}
          >
            ubuntu@server: ~ — bash
          </div>
        </div>

        {/* Terminal content */}
        <div style={{ padding: '40px 50px', height: 'calc(100% - 52px)', overflow: 'hidden' }}>
          {/* SECTION 1: Intro title */}
          <Sequence from={INTRO_START} durationInFrames={270}>
            <div
              style={{
                opacity: spring({ frame: frame - INTRO_START, fps, config: { damping: 80 } }),
                marginBottom: 30,
              }}
            >
              <div
                style={{
                  fontSize: 52,
                  fontWeight: 900,
                  color: '#00ff88',
                  fontFamily: fontMono,
                  marginBottom: 8,
                }}
              >
                # 修复中文字体"豆腐块"问题
              </div>
              <div style={{ fontSize: 28, color: '#8b949e', fontFamily: fontMono }}>
                Ubuntu / Debian · Remotion · Docker
              </div>
            </div>
          </Sequence>

          {/* SECTION 2: Show the problem */}
          <Sequence from={PROBLEM_START} durationInFrames={230}>
            <div style={{ marginBottom: 24 }}>
              <div
                style={{
                  fontSize: 28,
                  color: '#ffa500',
                  fontFamily: fontMono,
                  marginBottom: 16,
                  opacity: interpolate(frame - PROBLEM_START, [0, 8], [0, 1]),
                }}
              >
                {`# 🚨 Problem: 中文字体未安装`}
              </div>

              {/* Show bad command output */}
              <TerminalLine
                text="fc-list :lang=zh | head -5"
                frame={frame}
                startFrame={PROBLEM_START + 5}
                color="#fff"
              />
              <div
                style={{
                  fontFamily: fontMono,
                  fontSize: 26,
                  color: '#666',
                  marginLeft: 44,
                  marginBottom: 20,
                  opacity: interpolate(frame - PROBLEM_START, [20, 28], [0, 1]),
                }}
              >
                (no output — no CJK fonts installed)
              </div>

              {/* Show tofu boxes */}
              <TofuText frame={frame} startFrame={PROBLEM_START + 30} />
            </div>
          </Sequence>

          {/* SECTION 3: Fix commands */}
          <Sequence from={FIX_START} durationInFrames={170}>
            <div style={{ marginBottom: 24 }}>
              <div
                style={{
                  fontSize: 28,
                  color: '#00ff88',
                  fontFamily: fontMono,
                  marginBottom: 20,
                  opacity: interpolate(frame - FIX_START, [0, 8], [0, 1]),
                }}
              >
                {`# ✅ Solution: 安装 Noto CJK 字体`}
              </div>

              <TerminalLine
                text="sudo apt install -y fonts-noto-cjk"
                frame={frame}
                startFrame={FIX_START + 8}
                color="#fff"
              />
              <div
                style={{
                  fontFamily: fontMono,
                  fontSize: 24,
                  color: '#00ff88',
                  marginLeft: 44,
                  marginBottom: 12,
                  opacity: interpolate(frame - FIX_START, [32, 40], [0, 1]),
                }}
              >
                ✓ Installing... done
              </div>

              <TerminalLine
                text="fc-cache -fv"
                frame={frame}
                startFrame={FIX_START + 45}
                color="#fff"
              />
              <div
                style={{
                  fontFamily: fontMono,
                  fontSize: 24,
                  color: '#00ff88',
                  marginLeft: 44,
                  marginBottom: 20,
                  opacity: interpolate(frame - FIX_START, [60, 68], [0, 1]),
                }}
              >
                ✓ Font cache rebuilt
              </div>

              {/* Docker tip */}
              <div
                style={{
                  opacity: interpolate(frame - FIX_START, [70, 80], [0, 1]),
                  background: 'rgba(255,165,0,0.08)',
                  border: '1px solid rgba(255,165,0,0.3)',
                  borderRadius: 10,
                  padding: '16px 20px',
                  fontFamily: fontMono,
                  fontSize: 24,
                  color: '#ffa500',
                }}
              >
                {`# Docker 用户：在 Dockerfile 加入 ↓`}
                <br />
                <span style={{ color: '#fff' }}>
                  {'RUN apt-get install -y fonts-noto-cjk && fc-cache -fv'}
                </span>
              </div>
            </div>
          </Sequence>

          {/* SECTION 4: Show fixed result */}
          <Sequence from={RESULT_START} durationInFrames={90}>
            <FixedText frame={frame} startFrame={RESULT_START} />
          </Sequence>

          {/* SECTION 5: Outro */}
          <Sequence from={OUTRO_START} durationInFrames={40}>
            <div
              style={{
                position: 'absolute',
                bottom: 40,
                left: 50,
                right: 50,
                opacity: spring({ frame: frame - OUTRO_START, fps, config: { damping: 80 } }),
                textAlign: 'center',
              }}
            >
              <div
                style={{
                  fontSize: 36,
                  color: '#00ff88',
                  fontFamily: fontCJK,
                  fontWeight: 700,
                }}
              >
                🔧 When2buy · 技术小技巧
              </div>
              <div style={{ fontSize: 24, color: '#8b949e', fontFamily: fontMono, marginTop: 8 }}>
                apt install fonts-noto-cjk  ·  fc-cache -fv  ·  问题解决 ✓
              </div>
            </div>
          </Sequence>
        </div>
      </div>
    </AbsoluteFill>
  );
};
