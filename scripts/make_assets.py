from PIL import Image, ImageDraw, ImageFont
import os
os.makedirs("resources", exist_ok=True)
def font(size):
    import glob
    candidates=["/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
      "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf",
      "/usr/share/fonts/dejavu-sans-fonts/DejaVuSans-Bold.ttf",
      "/usr/share/fonts/liberation-sans/LiberationSans-Bold.ttf"]
    candidates+=glob.glob("/usr/share/fonts/**/DejaVuSans-Bold.ttf",recursive=True)
    candidates+=glob.glob("/usr/share/fonts/**/LiberationSans-Bold.ttf",recursive=True)
    for path in candidates:
        if os.path.exists(path):
            return ImageFont.truetype(path, size)
    return ImageFont.load_default()
def gradient(w,h):
    img=Image.new("RGB",(w,h)); px=img.load()
    for y in range(h):
        t=y/h; r=int(4+(11-4)*t); g=int(16+(94-16)*t); b=int(31+(215-31)*t)
        for x in range(w): px[x,y]=(r,g,b)
    return img
icon=gradient(1024,1024); d=ImageDraw.Draw(icon)
d.rounded_rectangle([150,150,874,874],radius=190,fill=(255,255,255))
d.text((512,430),"GP",font=font(300),fill=(7,26,51),anchor="mm")
for i,h in enumerate([120,190,270]):
    x=330+i*150
    d.rounded_rectangle([x,760-h,x+82,760],radius=24,fill=(34,197,94) if i==2 else (11,94,215))
icon.save("resources/icon.png")
sp=gradient(2732,2732); d=ImageDraw.Draw(sp)
d.rounded_rectangle([966,760,1766,1560],radius=180,fill=(255,255,255))
d.text((1366,1160),"GP",font=font(330),fill=(7,26,51),anchor="mm")
d.text((1366,1780),"Gestion Pro",font=font(190),fill=(255,255,255),anchor="mm")
d.text((1366,2010),"Stock - Caisse - Dettes - Benefices",font=font(82),fill=(188,210,239),anchor="mm")
sp.save("resources/splash.png")
print("icon + splash OK")
