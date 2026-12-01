import sys, numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage as ndi
src, out = sys.argv[1], sys.argv[2]

# --- step 2: left extension with feathered seam (only wall/table pixels of the photo are blended)
im = Image.open(f"{src}/heater-shoe-green-light.png").convert("RGB")
a = np.asarray(im).astype(np.float32); h, w, _ = a.shape
target = int(h * 16 / 9 * 1.25); add = target - w
strip = a[:, :24]; col = strip.mean(axis=1, keepdims=True)
F = 150
assert F < 190, "feather must stay left of the heater"
fill = np.repeat(col, add + F, axis=1)
fill = np.asarray(Image.fromarray(fill.clip(0,255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(8))).astype(np.float32)
rng = np.random.default_rng(3)
sd = float(np.std(strip - col))
fill += rng.normal(0, max(1.0, sd * 0.9), fill.shape)
canvas = np.zeros((h, target, 3), np.float32)
canvas[:, :add] = fill[:, :add]
canvas[:, add:] = a
t = np.linspace(0, 1, F)[None, :, None]
t = t * t * (3 - 2 * t)
canvas[:, add:add + F] = fill[:, add:add + F] * (1 - t) + a[:, :F] * t
res = Image.fromarray(canvas.clip(0, 255).astype(np.uint8))
res = res.resize((int(res.width * 1152 / res.height), 1152), Image.LANCZOS)
res.save(f"{out}/step-2-erwaermen.jpg", quality=86)
# proof: product area (x >= add+F) identical to source
assert np.array_equal(canvas[:, add + F:].astype(np.uint8), a[:, F:].astype(np.uint8))

# --- cut-out: first insole of mould-to-feet ("Before fitting")
m = Image.open(f"{src}/mould-to-feet.png").convert("RGB")
a = np.asarray(m).astype(np.float32)
border = np.concatenate([a[:40].reshape(-1,3), a[-40:].reshape(-1,3), a[:, :40].reshape(-1,3), a[:, -40:].reshape(-1,3)])
bg = np.median(border, axis=0)
# local background: heavily blurred image where strong objects are replaced by bg
d0 = np.sqrt(((a - bg) ** 2).sum(2))
tmp = a.copy(); tmp[d0 > 25] = bg
lbg = np.asarray(Image.fromarray(tmp.astype(np.uint8)).filter(ImageFilter.GaussianBlur(60))).astype(np.float32)
d = np.sqrt(((a - lbg) ** 2).sum(2))
mask = d > 28
mask = ndi.binary_closing(mask, iterations=3)
mask = ndi.binary_fill_holes(mask)
lab, n = ndi.label(mask)
sizes = ndi.sum(mask, lab, range(1, n + 1))
objs = ndi.find_objects(lab)
cands = [(i + 1, sizes[i], objs[i]) for i in range(n) if sizes[i] > 50000]
# leftmost large object = "Before fitting" insole
cands.sort(key=lambda c: c[2][1].start)
lid, sz, sl = cands[0]
print("objects", [(c[1], c[2]) for c in cands])
obj = lab == lid
obj = ndi.binary_opening(obj, iterations=2)
alpha = Image.fromarray((obj * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.2))
rgba = m.copy(); rgba.putalpha(alpha)
ys, xs = np.where(obj)
pad = 20
box = (max(0, xs.min() - pad), max(0, ys.min() - pad), min(m.width, xs.max() + pad), min(m.height, ys.max() + pad))
cut = rgba.crop(box)
cut.save(f"{out}/product-side.png", optimize=True)
print("cut size", cut.size)
# preview on white and dark
for name, colr in (("white", (255,255,255)), ("navy", (15,32,52))):
    bgim = Image.new("RGB", cut.size, colr); bgim.paste(cut, (0,0), cut); bgim.save(f"{out}/_prev_cut_{name}.jpg", quality=85)
