# Run: python3 test_game.py   Plays the game every possible way and tries to break it.
import itertools,pathlib,sys
from playwright.sync_api import sync_playwright
U=(pathlib.Path(__file__).parent/"index.html").resolve().as_uri();LOSS=[0,480,0,450,0,300,2000];bad=[];ok=lambda c,m:c or bad.append(m)
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={"width":390,"height":844});errs=[];g.on("pageerror",lambda e:errs.append(str(e)));g.route("**/*googleapis*",lambda r:r.abort());g.goto(U)
    seen=set();n=0
    for combo in itertools.product(["send","stop"],repeat=7):
        g.evaluate("c=>{document.getElementById('calm').click();c.forEach(x=>document.getElementById(x).click())}",list(combo));n+=1
        lost=sum(l for l,c in zip(LOSS,combo) if c=="send");sub=g.inner_text("#sub");v=g.inner_text("#verdict");seen.add(v)
        ok(f"€{5000-lost:,}" in sub,f"money {combo} {sub}");w=sum(1 for l,c in zip(LOSS,combo) if not l and c=="stop");ok((f"{w*20} minutes" in sub)==(w>0),f"minutes {combo}")
        ok(g.locator(".line").count()==7,"lines")
    ok(len(seen)==4,f"endings {seen}")
    # the clock runs out: everything left goes out unchecked
    g.clock.install();g.goto(U);g.click("#play");g.click("#send");g.clock.run_for(61000)
    ok("Time ran out" in g.inner_text("#sub") and "€1,770" in g.inner_text("#sub"),"clock: "+g.inner_text("#sub"))
    # clicks after the end change nothing
    before=g.inner_text("#sub");g.evaluate("for(let k=0;k<20;k++)document.getElementById('send').click()");ok(g.inner_text("#sub")==before,"late clicks")
    # hostile input
    g.fill("#firm","<img src=x onerror=alert(1)>");ok(g.locator(".crm img").count()==0,"html in company");
    for q in ["-5","999999999","","1e9"]:
        g.fill("#quotes",q);t=g.inner_text("#l1");ok("NaN" not in t and "-" not in t.split("quotes")[0].split(":")[-1],"quotes "+t)
    g.goto(U+"?code=%3Cscript%3Ealert(1)%3C/script%3EMAPLE-01");g.click("#calm");[g.click("#stop") for _ in range(7)];ok("<" not in g.inner_text("#l1"),"code "+g.inner_text("#l1"));print(g.inner_text("#l1"))
    # keyboard only
    g.goto(U);g.click("#calm");[g.keyboard.press("ArrowRight" if l else "ArrowLeft") for l in LOSS];ok("€5,000" in g.inner_text("#sub"),"keyboard");print(g.inner_text("#verdict"))
    # small phones, and nothing sent anywhere
    for w in (320,360,390,768,1280):
        g.set_viewport_size({"width":w,"height":800})
        for step in ("intro","game","end"):
            g.goto(U)
            if step!="intro":g.click("#calm")
            if step=="end":[g.click("#send") for _ in range(7)]
            ok(g.evaluate("document.documentElement.scrollWidth")<=w,f"too wide {w} {step}")
    ok(not errs,errs)
    src=open(pathlib.Path(__file__).parent/"index.html").read();ok(not any(x in src for x in ("fetch(","XMLHttp","sendBeacon")),"network")
    print(n,"ways to play,",len(bad),"problems",bad[:5])
sys.exit(bool(bad))
