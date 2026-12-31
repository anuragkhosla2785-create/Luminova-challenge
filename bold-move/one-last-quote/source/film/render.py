# Draws one or more scenes. Run from this folder: python3 render.py 0,1,2,3,4,5,6,7,8,9,10
import sys,subprocess,os,pathlib
H=pathlib.Path(__file__).parent.resolve();OUT=H/"out";OUT.mkdir(exist_ok=True)
from playwright.sync_api import sync_playwright
ks=[int(x) for x in sys.argv[1].split(",")]
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={"width":1920,"height":1080});g.goto((H/"film.html").as_uri());g.evaluate("document.fonts.ready")
    M=g.evaluate("META")
    for k in ks:
        n,d=M[k];N=round(d*30);tmp=str(OUT/f"{k:02d}.tmp.mp4")
        f=subprocess.Popen(["ffmpeg","-y","-loglevel","error","-f","image2pipe","-c:v","mjpeg","-framerate","30","-i","-","-c:v","libx264","-crf","17","-preset","veryfast","-pix_fmt","yuv420p","-r","30",tmp],stdin=subprocess.PIPE)
        for i in range(N):
            g.evaluate(f"draw({k},{i/30})");f.stdin.write(g.screenshot(type="jpeg",quality=92))
        f.stdin.close();assert f.wait()==0;os.rename(tmp,str(OUT/f"{k:02d}.mp4"))
