# Puts the cake into the game page. Run: python3 build.py
import pathlib
H=pathlib.Path(__file__).parent;s=(H/"game.src.html").read_text();assert "/*CAKE*/" in s
(H.parent/"index.html").write_text(s.replace("/*CAKE*/",(H/"cake.js").read_text().strip()))
