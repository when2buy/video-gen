#!/usr/bin/env python3
"""
When2Buy - Price Trend Video Renderer
Renders a price trend animation video for iPhone 15 Pro
"""
import os
import sys
import math
import imageio
import imageio_ffmpeg
from PIL import Image, ImageDraw, ImageFont
import numpy as np

# ─── Config ───────────────────────────────────────────────────────────────────
WIDTH, HEIGHT = 1920, 1080
FPS = 30
DURATION_SECONDS = 6
TOTAL_FRAMES = FPS * DURATION_SECONDS

OUT_PATH = os.path.join(os.path.dirname(__file__), "out", "when2buy_demo.mp4")
os.makedirs(os.path.dirname(OUT_PATH), exist_ok=True)

# ─── Colors ───────────────────────────────────────────────────────────────────
BG_COLOR = (248, 250, 252)        # #f8fafc light gray-white
CARD_BG   = (255, 255, 255)
PRIMARY   = (99,  102, 241)       # indigo-500
ACCENT    = (234, 179,  8)        # yellow-500 (savings highlight)
RED       = (239,  68,  68)       # price drop indicator
GREEN     = ( 34, 197,  94)       # buy signal
DARK      = ( 30,  41,  59)       # text dark
GRAY      = (100, 116, 139)       # text muted
LINE_CLR  = (99,  102, 241)       # chart line

# ─── Data ─────────────────────────────────────────────────────────────────────
PRICE_DATA = [
    {"day": "周一", "price": 9999},
    {"day": "周二", "price": 9899},
    {"day": "周三", "price": 9599},
    {"day": "周四", "price": 9299},
    {"day": "周五", "price": 8899},
    {"day": "周六", "price": 8499},
    {"day": "周日", "price": 7899},
]

# ─── Font Loading ─────────────────────────────────────────────────────────────
def find_font(size=48, bold=False):
    home = os.path.expanduser("~")
    candidates = [
        f"{home}/.fonts/NotoSansCJKsc-Bold.otf" if bold else f"{home}/.fonts/NotoSansCJKsc-Regular.otf",
        f"{home}/.fonts/NotoSansCJKsc-Medium.otf",
        "/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc" if bold else "/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc",
        "/usr/share/fonts/noto-cjk/NotoSansCJKsc-Bold.otf" if bold else "/usr/share/fonts/noto-cjk/NotoSansCJKsc-Regular.otf",
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
    ]
    for path in candidates:
        if os.path.exists(path):
            try:
                f = ImageFont.truetype(path, size)
                return f
            except Exception:
                pass
    return ImageFont.load_default()

# ─── Easing ───────────────────────────────────────────────────────────────────
def ease_out_cubic(t):
    return 1 - (1 - t) ** 3

def ease_in_out(t):
    return t * t * (3 - 2 * t)

def spring(frame, fps, damping=60):
    """Simple spring simulation"""
    t = frame / fps
    omega = 2 * math.pi * 3
    decay = math.exp(-damping / fps * frame * 0.1)
    val = 1 - math.cos(omega * t) * decay
    return max(0, min(1, val))

def lerp(a, b, t):
    t = max(0, min(1, t))
    return a + (b - a) * t

# ─── Drawing Helpers ──────────────────────────────────────────────────────────
def draw_rounded_rect(draw, x1, y1, x2, y2, radius, fill, outline=None, outline_width=2):
    draw.rounded_rectangle([x1, y1, x2, y2], radius=radius, fill=fill, outline=outline, width=outline_width)

def draw_text_centered(draw, text, cx, cy, font, fill, anchor="mm"):
    draw.text((cx, cy), text, font=font, fill=fill, anchor=anchor)

def alpha_composite_color(base_color, overlay_color, alpha):
    """Mix two RGB colors with alpha"""
    return tuple(int(b * (1 - alpha) + o * alpha) for b, o in zip(base_color, overlay_color))

# ─── Frame Renderer ───────────────────────────────────────────────────────────
def render_frame(frame_idx):
    img = Image.new("RGB", (WIDTH, HEIGHT), BG_COLOR)
    draw = ImageDraw.Draw(img)

    t_total = frame_idx / TOTAL_FRAMES  # 0..1 overall

    # ── Phase timings (0..1 within TOTAL_FRAMES) ──
    # 0.0 - 0.15: Title fade in
    # 0.1 - 0.6:  Chart line draws
    # 0.55 - 0.85: Data points + labels appear
    # 0.8 - 1.0:  "最佳入手时机" CTA appears

    # ── Background subtle gradient overlay ──
    for y in range(HEIGHT):
        alpha = y / HEIGHT * 0.04
        c = alpha_composite_color(BG_COLOR, PRIMARY, alpha * 0.3)
        draw.line([(0, y), (WIDTH, y)], fill=c)

    # ── Title ──────────────────────────────────────────────────────────────────
    title_t = min(1, max(0, (t_total - 0.0) / 0.15))
    title_alpha = ease_out_cubic(title_t)
    title_y_offset = lerp(40, 0, ease_out_cubic(title_t))

    font_title = find_font(80, bold=True)
    font_sub   = find_font(38, bold=False)
    font_label = find_font(32, bold=False)
    font_price = find_font(44, bold=True)
    font_big   = find_font(60, bold=True)
    font_cta   = find_font(68, bold=True)

    # Title text (simulate opacity with background blend)
    title_color = alpha_composite_color(BG_COLOR, DARK, title_alpha)
    sub_color   = alpha_composite_color(BG_COLOR, GRAY, title_alpha)

    draw_text_centered(draw, "iPhone 15 Pro  价格走势",
                       WIDTH//2, int(90 + title_y_offset), font_title, title_color)
    draw_text_centered(draw, "7日实时监控  ·  帮你抓住最佳入手时机",
                       WIDTH//2, int(185 + title_y_offset), font_sub, sub_color)

    # ── Chart Card ─────────────────────────────────────────────────────────────
    CARD_L, CARD_R = 120, WIDTH - 120
    CARD_T, CARD_B = 250, HEIGHT - 160
    card_alpha = ease_out_cubic(min(1, max(0, (t_total - 0.05) / 0.15)))
    card_bg = alpha_composite_color(BG_COLOR, CARD_BG, card_alpha)
    draw_rounded_rect(draw, CARD_L, CARD_T, CARD_R, CARD_B, 30, card_bg)

    # ── Chart Area ─────────────────────────────────────────────────────────────
    CHART_L = CARD_L + 120
    CHART_R = CARD_R - 80
    CHART_T = CARD_T + 80
    CHART_B = CARD_B - 120

    prices = [d["price"] for d in PRICE_DATA]
    max_p = max(prices)
    min_p = min(prices)
    p_range = max_p - min_p

    n = len(PRICE_DATA)

    def price_to_xy(i, price):
        x = CHART_L + (i / (n - 1)) * (CHART_R - CHART_L)
        y = CHART_B - ((price - min_p) / p_range) * (CHART_B - CHART_T)
        return (x, y)

    # Grid lines (horizontal)
    grid_alpha = ease_out_cubic(min(1, max(0, (t_total - 0.1) / 0.15)))
    grid_color = alpha_composite_color(CARD_BG, (226, 232, 240), grid_alpha)
    for row in range(5):
        gy = CHART_T + row * (CHART_B - CHART_T) / 4
        draw.line([(CHART_L, gy), (CHART_R, gy)], fill=grid_color, width=1)

    # Chart line progress
    chart_t = min(1, max(0, (t_total - 0.1) / 0.50))
    chart_progress = ease_out_cubic(chart_t)

    # Draw chart line up to current progress
    points = [price_to_xy(i, p["price"]) for i, p in enumerate(PRICE_DATA)]

    # Build line segments based on progress
    total_len = n - 1
    visible = chart_progress * total_len  # e.g. 3.5 means 3 full segments + 50% of 4th

    drawn_pts = []
    for i in range(n):
        if i <= int(visible):
            drawn_pts.append(points[i])
        elif i == int(visible) + 1:
            frac = visible - int(visible)
            px = lerp(points[i-1][0], points[i][0], frac)
            py = lerp(points[i-1][1], points[i][1], frac)
            drawn_pts.append((px, py))
            break

    # Draw thick line
    if len(drawn_pts) >= 2:
        for i in range(len(drawn_pts) - 1):
            # Draw multiple offsets for thickness
            x1, y1 = drawn_pts[i]
            x2, y2 = drawn_pts[i+1]
            for off in range(-3, 4):
                draw.line([(x1, y1+off), (x2, y2+off)], fill=LINE_CLR, width=1)

    # ── Data Points & Labels ───────────────────────────────────────────────────
    for i, pt in enumerate(points):
        pt_t = min(1, max(0, (t_total - 0.08 - i * 0.065) / 0.15))
        pt_alpha = ease_out_cubic(pt_t)
        if pt_alpha <= 0:
            continue

        px, py = pt
        is_last = (i == n - 1)

        # Dot
        r = int(lerp(0, 10, pt_alpha))
        dot_color = alpha_composite_color(CARD_BG, GREEN if is_last else LINE_CLR, pt_alpha)
        if r > 0:
            draw.ellipse([px-r, py-r, px+r, py+r], fill=dot_color)
            inner_r = max(1, r - 3)
            draw.ellipse([px-inner_r, py-inner_r, px+inner_r, py+inner_r], fill=CARD_BG)

        # X-axis label (day)
        day_color = alpha_composite_color(CARD_BG, GRAY, pt_alpha)
        draw_text_centered(draw, PRICE_DATA[i]["day"], int(px), int(CHART_B + 45),
                           font_label, day_color)

        # Price label above dot
        price_str = f"¥{PRICE_DATA[i]['price']:,}"
        if is_last:
            price_color = alpha_composite_color(CARD_BG, GREEN, pt_alpha)
        else:
            price_color = alpha_composite_color(CARD_BG, DARK, pt_alpha)
        label_y = int(py - 30)
        draw_text_centered(draw, price_str, int(px), label_y, font_price, price_color)

    # ── Savings Badge ──────────────────────────────────────────────────────────
    badge_t = min(1, max(0, (t_total - 0.70) / 0.20))
    badge_alpha = ease_out_cubic(badge_t)

    if badge_alpha > 0:
        badge_x = CARD_R - 320
        badge_y = CARD_T + 40
        badge_bg = alpha_composite_color(CARD_BG, (*ACCENT, ), badge_alpha)
        badge_fill = alpha_composite_color(CARD_BG, ACCENT, badge_alpha)
        draw_rounded_rect(draw, badge_x, badge_y, badge_x + 280, badge_y + 90, 20, badge_fill)

        badge_text_color = alpha_composite_color(badge_fill, (255, 255, 255), badge_alpha)
        draw_text_centered(draw, "已降价 ¥2,100", badge_x + 140, badge_y + 30, font_label, badge_text_color)
        draw_text_centered(draw, "历史最低价！", badge_x + 140, badge_y + 65, font_label, badge_text_color)

    # ── CTA Bottom ─────────────────────────────────────────────────────────────
    cta_t = min(1, max(0, (t_total - 0.82) / 0.18))
    cta_alpha = ease_out_cubic(cta_t)

    if cta_alpha > 0:
        cta_y = CARD_B + 60
        cta_bg = alpha_composite_color(BG_COLOR, PRIMARY, cta_alpha)
        cta_text_c = alpha_composite_color(BG_COLOR, (255, 255, 255), cta_alpha)

        draw_rounded_rect(draw, WIDTH//2 - 380, cta_y - 40, WIDTH//2 + 380, cta_y + 44, 40, cta_bg)
        draw_text_centered(draw, "现在入手，省 ¥2,100", WIDTH//2, cta_y + 2, font_cta, cta_text_c)

    # ── When2Buy Watermark ──────────────────────────────────────────────────────
    wm_font = find_font(30, bold=False)
    wm_color = alpha_composite_color(BG_COLOR, GRAY, 0.5)
    draw.text((WIDTH - 200, HEIGHT - 45), "When2Buy", font=wm_font, fill=wm_color, anchor="rs")

    return np.array(img)


# ─── Main ─────────────────────────────────────────────────────────────────────
def main():
    ffmpeg_exe = imageio_ffmpeg.get_ffmpeg_exe()
    print(f"ffmpeg: {ffmpeg_exe}")
    print(f"Rendering {TOTAL_FRAMES} frames at {FPS}fps → {OUT_PATH}")

    writer = imageio.get_writer(
        OUT_PATH,
        fps=FPS,
        codec="libx264",
        quality=8,
        ffmpeg_log_level="quiet",
        output_params=["-pix_fmt", "yuv420p"],
    )

    for i in range(TOTAL_FRAMES):
        frame = render_frame(i)
        writer.append_data(frame)
        if i % 30 == 0:
            print(f"  frame {i}/{TOTAL_FRAMES} ({100*i//TOTAL_FRAMES}%)")

    writer.close()
    size_mb = os.path.getsize(OUT_PATH) / 1024 / 1024
    print(f"Done! → {OUT_PATH} ({size_mb:.1f} MB)")


if __name__ == "__main__":
    main()
