#!/usr/bin/env python3
"""
When2Buy - Font Fix Tutorial Video
Terminal-style tutorial: how to fix Chinese tofu box rendering
Uses PIL + imageio (no Chrome/Chromium needed)
"""
import os
import math
import imageio
import imageio_ffmpeg
from PIL import Image, ImageDraw, ImageFont
import numpy as np

# ─── Config ───────────────────────────────────────────────────────────────────
WIDTH, HEIGHT = 1920, 1080
FPS = 30
DURATION_SECONDS = 9
TOTAL_FRAMES = FPS * DURATION_SECONDS
OUT_PATH = os.path.join(os.path.dirname(__file__), "out", "font_fix_tutorial.mp4")
os.makedirs(os.path.dirname(OUT_PATH), exist_ok=True)

# ─── Colors ───────────────────────────────────────────────────────────────────
BG          = (13, 17, 23)       # #0d1117 github dark
CARD_BG     = (22, 27, 34)       # #161b22
BORDER      = (48, 54, 61)       # #30363d
GREEN       = (0, 255, 136)      # terminal green
ORANGE      = (255, 165, 0)
RED_C       = (255, 68, 68)
WHITE       = (255, 255, 255)
GRAY        = (139, 148, 158)    # #8b949e
YELLOW      = (254, 188, 46)
DOT_RED     = (255, 95, 87)
DOT_YEL     = (254, 188, 46)
DOT_GRN_C   = (40, 200, 64)

# ─── Font Loading ─────────────────────────────────────────────────────────────
HOME = os.path.expanduser("~")

def load_font(size=36, bold=False):
    candidates_mono = [
        f"{HOME}/.fonts/JetBrainsMono-Bold.ttf" if bold else f"{HOME}/.fonts/JetBrainsMono-Regular.ttf",
        "/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf" if bold else "/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationMono-Bold.ttf" if bold else "/usr/share/fonts/truetype/liberation/LiberationMono-Regular.ttf",
        "/usr/share/fonts/truetype/ubuntu/Ubuntu-Bold.ttf" if bold else "/usr/share/fonts/truetype/ubuntu/Ubuntu-R.ttf",
    ]
    for path in candidates_mono:
        if os.path.exists(path):
            try:
                return ImageFont.truetype(path, size)
            except:
                pass
    return ImageFont.load_default()

def load_cjk_font(size=36, bold=False):
    candidates = [
        f"{HOME}/.fonts/NotoSansCJKsc-Bold.otf" if bold else f"{HOME}/.fonts/NotoSansCJKsc-Regular.otf",
        f"{HOME}/.fonts/NotoSansCJKsc-Medium.otf",
        "/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc" if bold else "/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc",
        "/usr/share/fonts/noto-cjk/NotoSansCJKsc-Bold.otf" if bold else "/usr/share/fonts/noto-cjk/NotoSansCJKsc-Regular.otf",
    ]
    for path in candidates:
        if os.path.exists(path):
            try:
                return ImageFont.truetype(path, size)
            except:
                pass
    return load_font(size, bold)

# Pre-load fonts
font_title   = load_font(46, bold=True)
font_mono    = load_font(30, bold=False)
font_mono_b  = load_font(30, bold=True)
font_code    = load_font(32, bold=False)
font_code_b  = load_font(34, bold=True)
font_small   = load_font(24, bold=False)
font_cjk_b   = load_cjk_font(48, bold=True)
font_cjk_sm  = load_cjk_font(30, bold=False)
font_cjk_big = load_cjk_font(56, bold=True)
font_cjk_xl  = load_cjk_font(64, bold=True)

# ─── Helpers ──────────────────────────────────────────────────────────────────
def ease_out(t):
    t = max(0.0, min(1.0, t))
    return 1 - (1 - t) ** 3

def lerp(a, b, t):
    t = max(0.0, min(1.0, t))
    return a + (b - a) * t

def lerp_color(c1, c2, t):
    t = max(0.0, min(1.0, t))
    return tuple(int(c1[i] + (c2[i] - c1[i]) * t) for i in range(3))

def alpha_blend(bg, fg, alpha):
    alpha = max(0.0, min(1.0, alpha))
    return lerp_color(bg, fg, alpha)

def phase(t_total, start, end):
    """Return 0..1 progress within a phase window (both in 0..1 of total)"""
    if t_total <= start:
        return 0.0
    if t_total >= end:
        return 1.0
    return (t_total - start) / (end - start)

def type_progress(text, frame, start_frame, speed=2.0):
    """Return partial text based on typing speed"""
    elapsed = max(0, frame - start_frame)
    chars = int(elapsed * speed)
    return text[:chars]

def draw_rounded_rect(draw, x1, y1, x2, y2, radius, fill, outline=None, outline_width=2):
    draw.rounded_rectangle([x1, y1, x2, y2], radius=radius, fill=fill, outline=outline, width=outline_width)

# ─── Scene Components ─────────────────────────────────────────────────────────

def draw_terminal_chrome(img, draw):
    """Draw the terminal window chrome"""
    # Window background
    draw_rounded_rect(draw, 60, 60, WIDTH-60, HEIGHT-60, 16, CARD_BG, outline=BORDER, outline_width=2)
    # Title bar
    draw_rounded_rect(draw, 60, 60, WIDTH-60, 112, 16, (22, 27, 34), outline=None)
    draw.rectangle([60, 96, WIDTH-60, 112], fill=CARD_BG)
    draw.line([(60, 112), (WIDTH-60, 112)], fill=BORDER, width=1)
    # Traffic lights
    for i, col in enumerate([DOT_RED, DOT_YEL, DOT_GRN_C]):
        cx = 96 + i * 28
        draw.ellipse([cx-8, 80-8, cx+8, 80+8], fill=col)
    # Title
    label = "ubuntu@server:~  —  bash"
    draw.text((140, 66), label, font=font_mono, fill=GRAY)
    # Scanlines (subtle)
    for y in range(112, HEIGHT-60, 4):
        draw.line([(60, y), (WIDTH-60, y)], fill=(0, 0, 0, 20), width=1)

def draw_section_header(draw, text, x, y, alpha, color=GREEN):
    c = alpha_blend(CARD_BG, color, alpha)
    draw.text((x, y), text, font=font_code_b, fill=c)

def draw_command(draw, text, x, y, frame, start_frame, speed=2.0, prompt_color=GRAY, text_color=WHITE):
    """Draw a typing command line"""
    draw.text((x, y), "$", font=font_code, fill=prompt_color)
    typed = type_progress(text, frame, start_frame, speed)
    elapsed = max(0, frame - start_frame)
    cursor = "█" if elapsed < len(text)/speed + 5 else ""
    draw.text((x + 40, y), typed + cursor, font=font_code, fill=text_color)

def draw_output_line(draw, text, x, y, alpha, color=GRAY, font=None):
    if font is None:
        font = font_mono
    c = alpha_blend(CARD_BG, color, alpha)
    draw.text((x, y), text, font=font, fill=c)

# ─── Frame Renderer ───────────────────────────────────────────────────────────
def render_frame(fi):
    img = Image.new("RGB", (WIDTH, HEIGHT), BG)
    draw = ImageDraw.Draw(img)

    t = fi / TOTAL_FRAMES  # 0..1

    # ── Scanlines overlay (background) ──
    for y in range(0, HEIGHT, 4):
        draw.line([(0, y), (WIDTH, y)], fill=(0, 0, 0), width=1)
        draw.line([(0, y+1), (WIDTH, y+1)], fill=(5, 8, 12), width=1)

    # ── Terminal chrome ──
    draw_terminal_chrome(img, draw)

    CONTENT_X = 100
    CONTENT_Y = 130

    # ────────────────────────────────────────────────────────────────────────
    # SECTION 1: Title (0.0 – 0.15)
    # ────────────────────────────────────────────────────────────────────────
    title_alpha = ease_out(phase(t, 0.0, 0.08))
    if title_alpha > 0:
        # Big title
        c_title = alpha_blend(CARD_BG, GREEN, title_alpha)
        draw.text((CONTENT_X, CONTENT_Y), "# 修复中文字体 \"豆腐块\" 问题", font=font_cjk_b, fill=c_title)
        c_sub = alpha_blend(CARD_BG, GRAY, title_alpha)
        draw.text((CONTENT_X, CONTENT_Y + 60), "Ubuntu / Debian  ·  Remotion  ·  Docker", font=font_mono, fill=c_sub)
        # Divider
        div_alpha = ease_out(phase(t, 0.05, 0.12))
        c_div = alpha_blend(CARD_BG, BORDER, div_alpha)
        draw.line([(CONTENT_X, CONTENT_Y + 100), (WIDTH - 100, CONTENT_Y + 100)], fill=c_div, width=1)

    # ────────────────────────────────────────────────────────────────────────
    # SECTION 2: Show the problem (0.12 – 0.44)
    # ────────────────────────────────────────────────────────────────────────
    prob_alpha = ease_out(phase(t, 0.12, 0.18))
    if prob_alpha > 0:
        Y = CONTENT_Y + 120
        # Section header
        draw_section_header(draw, "# 🚨 Problem: 中文字体未安装", CONTENT_X, Y, prob_alpha, ORANGE)

        # Command: fc-list
        cmd_frame = fi - int(0.18 * TOTAL_FRAMES)
        draw_command(draw, "fc-list :lang=zh | head -5", CONTENT_X, Y + 55, fi,
                     int(0.19 * TOTAL_FRAMES), speed=2.2)

        # Empty output (no fonts)
        no_output_alpha = ease_out(phase(t, 0.24, 0.28))
        draw_output_line(draw, "(no output — no CJK fonts installed)", CONTENT_X + 40, Y + 100,
                         no_output_alpha, (80, 90, 100))

        # Tofu boxes (the problem)
        tofu_alpha = ease_out(phase(t, 0.28, 0.33))
        if tofu_alpha > 0:
            tofu_y = Y + 145
            # Label
            draw_output_line(draw, "rendered output:", CONTENT_X, tofu_y, tofu_alpha)
            # Draw tofu squares
            tofu_chars = 8
            box_size = 50
            box_x = CONTENT_X
            box_y = tofu_y + 35
            # Shake effect
            shake = int(math.sin(fi * 0.5) * 3 * tofu_alpha) if tofu_alpha > 0.8 else 0
            for i in range(tofu_chars):
                bx = box_x + i * (box_size + 6) + shake
                c_box = alpha_blend(CARD_BG, (80, 80, 80), tofu_alpha)
                c_border = alpha_blend(CARD_BG, (100, 100, 100), tofu_alpha)
                draw.rectangle([bx, box_y, bx+box_size, box_y+box_size], fill=c_box, outline=c_border, width=2)

            # Caption
            tofu_caption_alpha = ease_out(phase(t, 0.33, 0.37))
            c_red = alpha_blend(CARD_BG, RED_C, tofu_caption_alpha)
            draw.text((CONTENT_X, box_y + box_size + 12), "↑ 中文变成了 \"豆腐块\" (tofu boxes)",
                      font=font_cjk_sm, fill=c_red)

    # ────────────────────────────────────────────────────────────────────────
    # SECTION 3: The fix (0.42 – 0.72)
    # ────────────────────────────────────────────────────────────────────────
    fix_alpha = ease_out(phase(t, 0.42, 0.47))
    if fix_alpha > 0:
        FY = CONTENT_Y + 120
        draw_section_header(draw, "# ✅ Solution: 安装 Noto CJK 字体", CONTENT_X, FY, fix_alpha, GREEN)

        # Command 1: apt install
        cmd1_start = int(0.47 * TOTAL_FRAMES)
        draw_command(draw, "sudo apt install -y fonts-noto-cjk", CONTENT_X, FY + 55, fi, cmd1_start, speed=2.5)

        # Output: Installing
        install_alpha = ease_out(phase(t, 0.55, 0.59))
        draw_output_line(draw, "Reading package lists... Done", CONTENT_X + 40, FY + 100, install_alpha, GRAY)
        install2_alpha = ease_out(phase(t, 0.57, 0.61))
        draw_output_line(draw, "Setting up fonts-noto-cjk... Done", CONTENT_X + 40, FY + 128, install2_alpha, GREEN)

        # Command 2: fc-cache
        cmd2_start = int(0.61 * TOTAL_FRAMES)
        cmd2_alpha = ease_out(phase(t, 0.60, 0.63))
        if cmd2_alpha > 0:
            draw_command(draw, "fc-cache -fv", CONTENT_X, FY + 165, fi, cmd2_start, speed=2.5)

        # Output: cache rebuilt
        cache_alpha = ease_out(phase(t, 0.65, 0.68))
        draw_output_line(draw, "/home/node/.fonts: caching, new cache contents: 3 fonts, 0 dirs",
                         CONTENT_X + 40, FY + 210, cache_alpha, GRAY, font=font_small)
        cache2_alpha = ease_out(phase(t, 0.66, 0.70))
        draw_output_line(draw, "✓ Font cache rebuilt", CONTENT_X + 40, FY + 235, cache2_alpha, GREEN)

        # Docker tip box
        docker_alpha = ease_out(phase(t, 0.68, 0.72))
        if docker_alpha > 0:
            bx1, by1, bx2, by2 = CONTENT_X, FY + 270, WIDTH - 100, FY + 360
            c_box_bg = alpha_blend(CARD_BG, (30, 20, 5), docker_alpha)
            c_box_border = alpha_blend(CARD_BG, (120, 80, 0), docker_alpha)
            draw_rounded_rect(draw, bx1, by1, bx2, by2, 10, c_box_bg, outline=c_box_border)
            docker_comment_c = alpha_blend(CARD_BG, ORANGE, docker_alpha)
            draw.text((bx1 + 20, by1 + 12), "# Docker 用户：在 Dockerfile 加入 ↓", font=font_cjk_sm, fill=docker_comment_c)
            code_c = alpha_blend(CARD_BG, WHITE, docker_alpha)
            draw.text((bx1 + 20, by1 + 48), "RUN apt-get install -y fonts-noto-cjk && fc-cache -fv", font=font_code, fill=code_c)

    # ────────────────────────────────────────────────────────────────────────
    # SECTION 4: Fixed result (0.72 – 0.90)
    # ────────────────────────────────────────────────────────────────────────
    result_alpha = ease_out(phase(t, 0.72, 0.77))
    if result_alpha > 0:
        RY = CONTENT_Y + 120
        draw_section_header(draw, "# ✓ After fix: 渲染正常！", CONTENT_X, RY, result_alpha, GREEN)

        # Command fc-list again
        draw_command(draw, "fc-list :lang=zh | head -3", CONTENT_X, RY + 55, fi,
                     int(0.77 * TOTAL_FRAMES), speed=2.5)

        # Good output
        fc_out_alpha = ease_out(phase(t, 0.80, 0.83))
        draw_output_line(draw, "/home/node/.fonts/NotoSansCJKsc-Bold.otf: Noto Sans CJK SC:style=Bold",
                         CONTENT_X + 40, RY + 105, fc_out_alpha, GREEN, font=font_small)
        draw_output_line(draw, "/home/node/.fonts/NotoSansCJKsc-Regular.otf: Noto Sans CJK SC:style=Regular",
                         CONTENT_X + 40, RY + 128, fc_out_alpha, GREEN, font=font_small)

        # Rendered output label
        rendered_alpha = ease_out(phase(t, 0.82, 0.85))
        draw_output_line(draw, "rendered output:", CONTENT_X, RY + 165, rendered_alpha)

        # Big Chinese text in a card
        big_text_alpha = ease_out(phase(t, 0.84, 0.87))
        if big_text_alpha > 0:
            scale_t = big_text_alpha
            tx1, ty1, tx2, ty2 = CONTENT_X, RY + 195, CONTENT_X + 700, RY + 295
            c_card_bg = alpha_blend(CARD_BG, (0, 20, 12), big_text_alpha)
            c_card_border = alpha_blend(CARD_BG, (0, 100, 60), big_text_alpha)
            draw_rounded_rect(draw, tx1, ty1, tx2, ty2, 12, c_card_bg, outline=c_card_border)
            c_cjk = alpha_blend(CARD_BG, GREEN, big_text_alpha)
            draw.text((tx1 + 24, ty1 + 16), "今日购入好时机 ✓", font=font_cjk_xl, fill=c_cjk)

        # Caption
        caption_alpha = ease_out(phase(t, 0.86, 0.89))
        draw_output_line(draw, "✓ 中文字体渲染正常！问题解决 🎉", CONTENT_X, RY + 305,
                         caption_alpha, GREEN, font=font_cjk_sm)

    # ────────────────────────────────────────────────────────────────────────
    # SECTION 5: Outro / summary (0.90 – 1.0)
    # ────────────────────────────────────────────────────────────────────────
    outro_alpha = ease_out(phase(t, 0.90, 0.95))
    if outro_alpha > 0:
        # Bottom strip
        strip_y = HEIGHT - 100
        c_strip = alpha_blend(BG, (0, 40, 25), outro_alpha)
        draw.rectangle([60, strip_y, WIDTH-60, HEIGHT-62], fill=c_strip)
        draw.line([(60, strip_y), (WIDTH-60, strip_y)], fill=alpha_blend(BG, (0, 80, 50), outro_alpha), width=1)

        # Brand + tip
        c_brand = alpha_blend(c_strip, GREEN, outro_alpha)
        draw.text((CONTENT_X, strip_y + 14), "🔧 When2buy · 技术小技巧", font=font_cjk_sm, fill=c_brand)
        c_tip = alpha_blend(c_strip, GRAY, outro_alpha)
        draw.text((CONTENT_X, strip_y + 48), "apt install fonts-noto-cjk  ·  fc-cache -fv  ·  问题解决 ✓", font=font_mono, fill=c_tip)

    return np.array(img)


# ─── Main ─────────────────────────────────────────────────────────────────────
def main():
    ffmpeg_exe = imageio_ffmpeg.get_ffmpeg_exe()
    print(f"ffmpeg: {ffmpeg_exe}")
    print(f"Rendering {TOTAL_FRAMES} frames ({DURATION_SECONDS}s) → {OUT_PATH}")

    writer = imageio.get_writer(
        OUT_PATH,
        fps=FPS,
        codec="libx264",
        quality=8,
        ffmpeg_log_level="quiet",
        output_params=["-pix_fmt", "yuv420p"],
    )

    for i in range(TOTAL_FRAMES):
        frame_data = render_frame(i)
        writer.append_data(frame_data)
        if i % 30 == 0:
            pct = 100 * i // TOTAL_FRAMES
            print(f"  frame {i}/{TOTAL_FRAMES} ({pct}%)")

    writer.close()
    size_mb = os.path.getsize(OUT_PATH) / 1024 / 1024
    print(f"\nDone! → {OUT_PATH} ({size_mb:.1f} MB)")


if __name__ == "__main__":
    main()
