# Remotion 视频渲染环境配置指南

## 🖥️ 服务器信息

- **地址**: 139.59.119.65
- **SSH密钥**: `~/.ssh/video_render_key`
- **项目路径**: `/root/video-project`
- **视频输出**: `/root/video-project/out/`

## 🔐 SSH 连接

```bash
ssh -i ~/.ssh/video_render_key root@139.59.119.65
```

## 📦 已安装依赖

### 系统依赖（Chrome Headless Shell）
```bash
libnss3
libdbus-1-3
libatk1.0-0
libgbm-dev
libasound2t64
libxrandr2
libxkbcommon-dev
libxfixes3
libxcomposite1
libxdamage1
libpango-1.0-0
libcairo2
libcups2
libatk-bridge2.0-0
ffmpeg
```

### Node.js 环境
- **Node.js**: v22.22.0
- **npm**: 10.9.4
- **ffmpeg**: 6.1.1

## 🚀 渲染视频

### 1. SSH 登录
```bash
ssh -i ~/.ssh/video_render_key root@139.59.119.65
cd /root/video-project
```

### 2. 修改视频内容
编辑 `src/HelloWorld.tsx` 修改视频内容、文案、价格等

### 3. 渲染视频
```bash
npx remotion render HelloWorld out/when2buy-demo.mp4
```

### 4. 下载视频到本地
```bash
scp -i ~/.ssh/video_render_key root@139.59.119.65:/root/video-project/out/when2buy-demo.mp4 ./
```

## 🎨 项目结构

```
video-project/
├── src/
│   ├── HelloWorld.tsx    # 主视频组件
│   └── index.tsx         # Remotion 入口
├── out/                  # 输出目录
├── package.json
├── tsconfig.json
└── remotion.config.ts    # Remotion 配置
```

## ⚙️ 配置说明

### remotion.config.ts
```typescript
import { Config } from '@remotion/cli/config';

Config.setVideoImageFormat('jpeg');
Config.setOverwriteOutput(true);
Config.setEntryPoint('./src/index.tsx');
```

### 视频参数（src/index.tsx）
```typescript
<Composition
  id="HelloWorld"
  component={HelloWorld}
  durationInFrames={150}  // 150帧 = 5秒（30fps）
  fps={30}
  width={1920}
  height={1080}
/>
```

## 🔧 常见问题

### Q: 中文字体显示不出来？
A: 需要在组件中引入中文字体（Noto Sans SC 或思源黑体）

### Q: 渲染速度慢？
A: 当前使用 1x concurrency，可以增加并发：
```bash
npx remotion render HelloWorld out/video.mp4 --concurrency=2
```

### Q: 修改视频尺寸？
A: 在 `src/index.tsx` 的 Composition 中修改 `width` 和 `height`

### Q: 如何批量生成视频？
A: 通过传递 JSON 数据到组件 props：
```bash
npx remotion render HelloWorld out/video.mp4 --props='{"products":[...]}'
```

## 🌐 Remotion 官方资源

- 文档: https://www.remotion.dev/docs
- 模板库: https://www.remotion.dev/templates
- 示例: https://github.com/remotion-dev/remotion
- Discord: https://remotion.dev/discord

## 💡 进阶优化

### 1. 使用 Lambda 云端渲染（更快）
```bash
npx remotion lambda render HelloWorld out/video.mp4
```

### 2. 启用 GPU 加速
需要安装 NVIDIA 驱动和 CUDA

### 3. 批量渲染脚本
创建 `render-batch.sh`：
```bash
#!/bin/bash
for product in iphone airpods macbook; do
  npx remotion render HelloWorld out/${product}.mp4 \
    --props="{\"product\":\"$product\"}"
done
```

## 🎬 快速测试

预览视频（不渲染）：
```bash
npx remotion studio
# 然后在浏览器打开 http://139.59.119.65:3000
```

## 📊 性能参考

- **渲染时间**: ~30秒（150帧，2vCPU）
- **视频大小**: ~750KB（1080p，5秒，H.264）
- **并发渲染**: 可提升到 2-4x（取决于 CPU）

---

**更新日期**: 2026-02-17
**维护者**: When2Buy CTO Bot
