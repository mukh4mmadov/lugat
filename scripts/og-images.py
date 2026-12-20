"""Share images (public/og-image.jpg and public/og/*.jpg) in the K-TALIM brand.

These are the pictures Telegram and other apps show under a ktalim.uz link.
Run it after adding a guide or section, then commit the images:

    python3 scripts/og-images.py

Needs Pillow, the Inter font and a font with Hangul (for example
WenQuanYi Zen Hei or Noto Sans CJK). Set OG_LATIN_FONT and OG_KOREAN_FONT to
point at other font files.
"""

import os
import re

from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "public")
W, H = 1200, 630
BG = (11, 17, 32)
RED = (218, 58, 62)
ACCENT = (255, 107, 110)
TEXT = (248, 250, 252)
MUTED = (148, 163, 184)
CHIP_BG = (30, 41, 59)
CHIP_LINE = (51, 65, 85)

LATIN_BLACK = os.environ.get("OG_LATIN_FONT", "/usr/share/fonts/opentype/inter/Inter-Black.otf")
LATIN_BOLD = LATIN_BLACK.replace("Black", "Bold")
KOREAN = os.environ.get("OG_KOREAN_FONT", "/usr/share/fonts/truetype/wqy/wqy-zenhei.ttc")

UZ = "KOREYS TILI · O'ZBEK TILIDA"
RU = "КОРЕЙСКИЙ ЯЗЫК · НА РУССКОМ"

# file, subtitle, title parts (text, accent?), watermark, chips
IMAGES = [
    ("og-image", UZ, [("Koreys tilini ", 0), ("o'zbek tilida", 1), (" o'rganing", 0)], "한국어", ["So'zlar va takrorlash", "Grammatika", "TOPIK imtihonlari", "AI ustoz"]),
    ("og/courses", UZ, [("Koreyscha ", 0), ("so'zlarni", 1), (" yodlash", 0)], "단어", ["Kartochkalar", "Tinglash", "Diktant"]),
    ("og/grammar", UZ, [("Koreys tili ", 0), ("grammatikasi", 1), (" o'zbek tilida", 0)], "문법", ["Tushuntirish", "Mashqlar", "AI tekshiradi"]),
    ("og/stories", UZ, [("Koreyscha ", 0), ("hikoyalar", 1)], "이야기", ["Oson matnlar", "Bosib tarjima", "Savollar"]),
    ("og/topik", UZ, [("TOPIK I va II ", 0), ("mock imtihon", 1), (" onlayn", 0)], "토픽", ["Tinglash", "O'qish", "Yozish", "Ball va daraja"]),
    ("og/topik-ru", "КОРЕЙСКИЙ ЯЗЫК · TOPIK", [("Пробный TOPIK I и II ", 0), ("онлайн", 1)], "토픽", ["Аудирование", "Чтение", "Письмо"]),
    ("og/korea", UZ, [("Koreyada ", 0), ("o'qish", 1), (": universitetlar va narxlar", 0)], "유학", ["Universitetlar", "Kontrakt narxi", "Viza"]),
    ("og/korea-ru", "КОРЕЙСКИЙ ЯЗЫК · УЧЁБА В КОРЕЕ", [("Учёба ", 0), ("в Корее", 1), (": вузы и стоимость", 0)], "유학", ["Университеты", "Стоимость", "Виза"]),
    ("og/korean-name", UZ, [("Ismingiz ", 0), ("koreyscha", 1), (" qanday yoziladi?", 0)], "무함마드", ["Ismingizni yozing", "Talaffuzi", "Do'stlarga ulashing"]),
    ("og/korean-name-ru", "КОРЕЙСКИЙ ЯЗЫК · ХАНГЫЛЬ", [("Ваше имя ", 0), ("по-корейски", 1)], "알렉산드르", ["Напишите имя", "Произношение", "Поделитесь"]),
    ("og/guides", UZ, [("Koreys tili bo'yicha ", 0), ("qo'llanmalar", 1)], "가이드", ["가 Alifbo", "Iboralar", "K-drama so'zlari", "TOPIK"]),
    ("og/guides-ru", RU, [("Корейский язык ", 0), ("для начинающих", 1)], "가이드", ["가 Алфавит", "Фразы", "Слова из дорам"]),
    ("og/guide-hangul", UZ, [("Koreys alifbosi ", 0), ("Hangul", 1)], "한글", ["가 Harflar", "Talaffuzi bilan", "O'qish qoidalari"]),
    ("og/guide-korean-numbers", UZ, [("Koreyscha ", 0), ("raqamlar", 1)], "숫자", ["일 이 삼 · 하나 둘 셋", "Soat, pul, sana"]),
    ("og/guide-topik", UZ, [("TOPIK nima va qanday ", 0), ("topshiriladi", 1)], "토픽", ["TOPIK I va II", "Darajalar va ball", "O'zbekistonda"]),
    ("og/guide-greetings", UZ, [("Koreys tilida ", 0), ("salomlashish", 1)], "안녕하세요", ["Salom va xayr", "Tanishuv", "Talaffuzi bilan"]),
    ("og/guide-basic-phrases", UZ, [("Eng kerakli ", 0), ("koreyscha iboralar", 1)], "감사합니다", ["Rahmat, kechirasiz", "Do'kon va kafe", "Talaffuzi bilan"]),
    ("og/guide-kdrama-words", UZ, [("Oppa, saranghae, daebak ", 0), ("nima degani?", 1)], "오빠", ["K-drama", "K-pop", "Talaffuzi bilan"]),
    ("og/guide-politeness", UZ, [("Koreys tilida ", 0), ("hurmat darajalari", 1)], "해요", ["합니다 · 해요 · 반말", "Qachon qaysi biri"]),
    ("og/guide-learn-korean", UZ, [("Koreys tilini ", 0), ("noldan", 1), (" o'rganish rejasi", 0)], "시작", ["가 Hangul", "So'zlar", "Grammatika", "TOPIK"]),
    ("og/guide-family", UZ, [("Koreys tilida ", 0), ("oila a'zolari", 1)], "가족", ["Ota, ona, aka, opa", "오빠 · 형 · 언니 · 누나"]),
    ("og/guide-korean-food", UZ, [("Koreys ", 0), ("taomlari", 1), (" va ovqat so'zlari", 0)], "김치", ["Ramyon, bibimbap", "Ta'm so'zlari", "Kafeda"]),
    ("og/guide-days-months-time", UZ, [("Hafta kunlari, ", 0), ("oylar", 1), (" va soat", 0)], "월요일", ["Kunlar va oylar", "Soat, daqiqa", "Talaffuzi bilan"]),
    ("og/guide-eps-topik", UZ, [("EPS-TOPIK: Koreyaga ", 0), ("ishga borish", 1), (" imtihoni", 0)], "취업", ["Imtihon tuzilishi", "Ro'yxatdan o'tish", "Tayyorgarlik"]),
    ("og/guide-milliy-sertifikat", UZ, [("Koreys tilidan ", 0), ("milliy sertifikat", 1)], "자격증", ["Sanalar", "Format", "Darajalar"]),
    ("og/guide-ru-hangul", RU, [("Корейский алфавит ", 0), ("хангыль", 1)], "한글", ["가 Буквы и слоги", "Произношение"]),
    ("og/guide-ru-greetings", RU, [("Приветствия ", 0), ("на корейском", 1)], "안녕하세요", ["Здравствуйте", "Знакомство", "Произношение"]),
    ("og/guide-ru-basic-phrases", RU, [("Нужные ", 0), ("корейские фразы", 1)], "감사합니다", ["Спасибо, извините", "Магазин и кафе"]),
    ("og/guide-ru-kdrama-words", RU, [("Оппа, саранхэ, тэбак: ", 0), ("что это значит?", 1)], "오빠", ["Дорамы", "K-pop", "Произношение"]),
    ("og/guide-ru-korean-numbers", RU, [("Корейские ", 0), ("числа", 1)], "숫자", ["하나 둘 셋 · 일 이 삼", "Время, деньги, даты"]),
    ("og/guide-ru-topik", RU, [("Что такое TOPIK и ", 0), ("как его сдать", 1)], "토픽", ["TOPIK I и II", "Уровни и баллы", "Подготовка"]),
    ("og/guide-ru-eps-topik", RU, [("EPS-TOPIK: корейский ", 0), ("для работы в Корее", 1)], "취업", ["Структура экзамена", "Регистрация", "Подготовка"]),
]

HANGUL = re.compile(r"[\u1100-\u11ff\u3130-\u318f\uac00-\ud7af]")


def font(path, size):
    return ImageFont.truetype(path, size)


def runs(text):
    """Split text into (piece, is_korean) runs so each piece uses a font that has its letters."""
    out = []
    for ch in text:
        k = bool(HANGUL.match(ch))
        if out and out[-1][1] == k:
            out[-1][0] += ch
        else:
            out.append([ch, k])
    return out


def mixed_width(draw, text, latin, korean):
    return sum(draw.textlength(piece, font=korean if k else latin) for piece, k in runs(text))


def draw_mixed(draw, xy, text, latin, korean, fill):
    x, y = xy
    for piece, k in runs(text):
        f = korean if k else latin
        draw.text((x, y), piece, font=f, fill=fill)
        x += draw.textlength(piece, font=f)


def background():
    img = Image.new("RGB", (W, H), BG)
    glow = Image.new("L", (W, H), 0)
    g = ImageDraw.Draw(glow)
    g.ellipse((W - 520, -360, W + 360, 380), fill=70)
    g.ellipse((-300, H - 160, 380, H + 300), fill=30)
    glow = glow.filter(ImageFilter.GaussianBlur(140))
    img.paste(Image.new("RGB", (W, H), RED), (0, 0), glow)
    return img


def layout_title(draw, parts, f, max_w):
    words = []
    for text, accent in parts:
        for token in re.findall(r"\S+\s*", text):
            words.append((token, accent))
    lines, line, width = [], [], 0
    for token, accent in words:
        w = draw.textlength(token, font=f)
        if line and width + w - draw.textlength(" ", font=f) > max_w:
            lines.append(line)
            line, width = [], 0
        line.append((token, accent))
        width += w
    if line:
        lines.append(line)
    return lines


def make(name, subtitle, parts, watermark, chips):
    img = background().convert("RGBA")
    layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    ld = ImageDraw.Draw(layer)
    wm = font(KOREAN, 210 if len(watermark) <= 3 else 150)
    ww = ld.textlength(watermark, font=wm)
    ld.text((W - 70 - ww, 210), watermark, font=wm, fill=(255, 255, 255, 16))
    img = Image.alpha_composite(img, layer).convert("RGB")
    d = ImageDraw.Draw(img)

    d.rounded_rectangle((80, 72, 168, 160), radius=22, fill=RED)
    kf = font(LATIN_BLACK, 56)
    box = d.textbbox((0, 0), "K", font=kf)
    d.text((124 - (box[2] - box[0]) / 2 - box[0], 116 - (box[3] - box[1]) / 2 - box[1]), "K", font=kf, fill="white")
    d.text((192, 74), "K-TALIM", font=font(LATIN_BLACK, 48), fill=TEXT)
    sub = font(LATIN_BOLD, 20)
    x = 194
    for ch in subtitle:
        d.text((x, 136), ch, font=sub, fill=ACCENT)
        x += d.textlength(ch, font=sub) + 3
    site = font(LATIN_BOLD, 26)
    d.text((W - 80 - d.textlength("ktalim.uz", font=site), 98), "ktalim.uz", font=site, fill=MUTED)

    size = 66
    while True:
        tf = font(LATIN_BLACK, size)
        lines = layout_title(d, parts, tf, W - 160)
        if len(lines) <= 2 or size <= 48:
            break
        size -= 4
    y = 228 if len(lines) == 1 else 214
    for line in lines:
        x = 80
        for token, accent in line:
            d.text((x, y), token, font=tf, fill=ACCENT if accent else TEXT)
            x += d.textlength(token, font=tf)
        y += int(size * 1.18)

    cf = font(LATIN_BOLD, 24)
    kcf = font(KOREAN, 24)
    x, y = 80, 500
    for chip in chips:
        w = mixed_width(d, chip, cf, kcf) + 44
        d.rounded_rectangle((x, y, x + w, y + 56), radius=28, fill=CHIP_BG, outline=CHIP_LINE, width=2)
        draw_mixed(d, (x + 22, y + 13), chip, cf, kcf, TEXT)
        x += w + 14

    img.save(os.path.join(OUT, f"{name}.jpg"), quality=88, optimize=True, progressive=True)


if __name__ == "__main__":
    for spec in IMAGES:
        make(*spec)
    print(f"Wrote {len(IMAGES)} share images")
