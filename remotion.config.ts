import { Config } from '@remotion/cli/config';

Config.setVideoImageFormat('jpeg');
Config.setOverwriteOutput(true);

// Use Playwright's pre-installed Chromium (system libs already present)
Config.setBrowserExecutable(
  '/home/node/.cache/ms-playwright/chromium_headless_shell-1208/chrome-headless-shell-linux64/chrome-headless-shell'
);

// 视频配置
Config.setEntryPoint('./src/index.ts');
