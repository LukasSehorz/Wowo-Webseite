"""Builds the site images from original Formthotics photos.

Only crops, resizes and background extensions. Pixels of insoles, heater and shoes stay original.
Usage: python3 -I build.py <orig_dir> <out_dir>
"""
import sys
import numpy as np
from PIL import Image, ImageFilter

src, out = sys.argv[1], sys.argv[2]


def load(name):
    return Image.open(f"{src}/{name}.png").convert("RGB")


def crop_square(im, cx, cy, size_out=2048):
    s = min(im.size)
    x = int(round(cx * im.width - s / 2))
    y = int(round(cy * im.height - s / 2))
    x = max(0, min(im.width - s, x))
    y = max(0, min(im.height - s, y))
    return im.crop((x, y, x + s, y + s)).resize((size_out, size_out), Image.LANCZOS)


def extend(im, target_w, side, strip=24, seed=1):
    """Extends the canvas to target_w on one side with a calm continuation of the edge colours.

    Each row takes the mean of the outer `strip` columns, the new area is blurred vertically and gets
    fine grain like the photo. The original image is pasted back unchanged.
    """
    a = np.asarray(im).astype(np.float32)
    h, w, _ = a.shape
    add = target_w - w
    edge = a[:, :strip] if side == "left" else a[:, -strip:]
    col = edge.mean(axis=1, keepdims=True)  # h x 1 x 3
    fill = np.repeat(col, add, axis=1)
    fill_img = Image.fromarray(np.clip(fill, 0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(6))
    fill = np.asarray(fill_img).astype(np.float32)
    # grain measured from the edge strip
    noise_sd = float(np.std(edge - edge.mean(axis=1, keepdims=True)))
    rng = np.random.default_rng(seed)
    fill = fill + rng.normal(0, max(1.0, noise_sd * 0.9), fill.shape)
    canvas = np.zeros((h, target_w, 3), np.float32)
    if side == "left":
        canvas[:, :add] = fill
        canvas[:, add:] = a
    else:
        canvas[:, :w] = a
        canvas[:, w:] = fill
    # soft seam: blend 40 px of the fill into the photo edge region of the FILL only (photo pixels untouched)
    res = Image.fromarray(np.clip(canvas, 0, 255).astype(np.uint8))
    return res


# 1 intro card: insole goes into the shoe
step1 = load("step-1")  # 3200x4798
step1.resize((1600, 2399), Image.LANCZOS).save(f"{out}/fitting-hands.jpg", quality=86)

# 2 feature squares
crop_square(load("formthotics-medical"), 0.52, 0.5).save(f"{out}/feature-thermoformbar.jpg", quality=86)
crop_square(load("foam"), 0.5, 0.5).save(f"{out}/feature-gefraest.jpg", quality=86)
crop_square(load("ori-dual-medium"), 0.55, 0.5).save(f"{out}/feature-fersenschale.jpg", quality=86)
crop_square(load("step-3"), 0.5, 0.5).save(f"{out}/feature-justierbar.jpg", quality=86)

# 3 step 2: original heater, extended to the left so the copy sits on calm wall
heater = load("heater-shoe-green-light")  # 3200x2133
h = heater.height
ext = extend(heater, int(h * 16 / 9 * 1.25), "left")  # wider than 16:9 so cover crops keep the heater right
ext = ext.resize((int(ext.width * 1152 / ext.height), 1152), Image.LANCZOS)
ext.save(f"{out}/step-2-erwaermen.jpg", quality=86)

# 4 about hero: trimming an insole, heater behind, extended to 21:9 on the calm right side
trim = load("single-medium-trimming")  # 3200x2134
ext = extend(trim, int(trim.height * 21 / 9), "right", seed=2)
ext = ext.resize((2400, int(2400 * ext.height / ext.width)), Image.LANCZOS)
ext.save(f"{out}/about-hero.jpg", quality=86)

# 5 product cut-out: first insole ("Before fitting") from mould-to-feet
m = load("mould-to-feet")
a = np.asarray(m).astype(np.float32)
bg = np.asarray(m.filter(ImageFilter.GaussianBlur(120))).astype(np.float32)
# background estimate from a heavily blurred copy with the object suppressed: use median of borders instead
border = np.concatenate([a[:40].reshape(-1, 3), a[-40:].reshape(-1, 3), a[:, :40].reshape(-1, 3), a[:, -40:].reshape(-1, 3)])
bgc = np.median(border, axis=0)
dist = np.sqrt(((a - bgc) ** 2).sum(axis=2))
print("bg colour", bgc)
np.save(f"{out}/_dist.npy", dist)
