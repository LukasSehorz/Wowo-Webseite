import sys, numpy as np
from PIL import Image, ImageFilter
src, out = sys.argv[1], sys.argv[2]
rng = np.random.default_rng(7)

def smooth(x, r):
    return np.asarray(Image.fromarray(x.clip(0,255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(r))).astype(np.float32)

def extend_h(a, add, side, F):
    h, w, _ = a.shape
    strip = a[:, :24] if side == "left" else a[:, -24:]
    col = strip.mean(1, keepdims=True)
    fill = smooth(np.repeat(col, add + F, 1), 10)
    fill += rng.normal(0, max(1.0, float(np.std(strip - col)) * 0.9), fill.shape)
    t = np.linspace(0, 1, F)[None, :, None]; t = t * t * (3 - 2 * t)
    if side == "left":
        c = np.concatenate([fill[:, :add], fill[:, add:] * (1 - t) + a[:, :F] * t, a[:, F:]], 1)
    else:
        c = np.concatenate([a[:, :w - F], a[:, w - F:] * (1 - t[:, ::-1]) + fill[:, :F] * t[:, ::-1] * 0 + fill[:, :F] * (1 - t[:, ::-1]) * 0, fill[:, F:]], 1)
        # right: blend photo edge band into fill
        band = a[:, w - F:] * (1 - t) + fill[:, :F] * t
        c = np.concatenate([a[:, :w - F], band, fill[:, F:]], 1)
    return c

def extend_top(a, add, F):
    strip = a[:24]
    row = strip.mean(0, keepdims=True)
    fill = smooth(np.repeat(row, add + F, 0), 10)
    fill += rng.normal(0, max(1.0, float(np.std(strip - row)) * 0.9), fill.shape)
    t = np.linspace(0, 1, F)[:, None, None]; t = t * t * (3 - 2 * t)
    return np.concatenate([fill[:add], fill[add:] * (1 - t) + a[:F] * t, a[F:]], 0)

# step 2: heater smaller and further right
a = np.asarray(Image.open(f"{src}/heater-shoe-green-light.png").convert("RGB")).astype(np.float32)
h, w, _ = a.shape
top = int(h * 0.35)
c = extend_top(a, top, 110)
H = c.shape[0]; W = int(H * 2.05)
c = extend_h(c, W - w, "left", 150)
im = Image.fromarray(c.clip(0, 255).astype(np.uint8))
# proof: heater/shoes/hand region identical
core = c[top + 110:, (W - w) + 150:]
assert np.array_equal(core.clip(0,255).astype(np.uint8), a[110:, 150:].astype(np.uint8))
im.resize((int(W * 1300 / H), 1300), Image.LANCZOS).save(f"{out}/step-2-erwaermen.jpg", quality=86)
print("step2", W, H, "heater from", round((W - w + 192) / W, 3))

# about hero: right extension with feather over the plain backdrop
a = np.asarray(Image.open(f"{src}/single-medium-trimming.png").convert("RGB")).astype(np.float32)
h, w, _ = a.shape
F = 400
c = extend_h(a, int(h * 21 / 9) - w, "right", F)
assert np.array_equal(c[:, :w - F].clip(0,255).astype(np.uint8), a[:, :w - F].astype(np.uint8))
im = Image.fromarray(c.clip(0, 255).astype(np.uint8))
im.resize((2400, int(2400 * im.height / im.width)), Image.LANCZOS).save(f"{out}/about-hero.jpg", quality=86)
print("about", im.size)
