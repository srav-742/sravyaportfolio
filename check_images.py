from PIL import Image
import os

for filename in ['about-half.png', 'what-i-do-girl.png', 'hero-girl.png']:
    path = os.path.join('public', filename)
    if os.path.exists(path):
        im = Image.open(path)
        print(f"{filename}: mode={im.mode}, size={im.size}")
        # Let's check if the image has actual transparent pixels, or if all alpha values are 255.
        if im.mode in ('RGBA', 'LA') or (im.mode == 'P' and 'transparency' in im.info):
            # Check a few pixels or scan to see if there are any transparent pixels
            rgba = im.convert('RGBA')
            datas = rgba.getdata()
            transparent_pixels = sum(1 for item in datas if item[3] < 255)
            print(f"  Transparent pixels: {transparent_pixels} / {len(datas)}")
        else:
            print("  No alpha channel")
    else:
        print(f"{filename} not found")
