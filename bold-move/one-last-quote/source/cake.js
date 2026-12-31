// The spreadsheet cake. Returns SVG. Origin = bottom centre, about 340 wide and 350 tall.
const CAKE=(o={})=>{
 const m=o.mood||"happy",lx=(o.look?.[0]||0)*9,ly=(o.look?.[1]||0)*7,f=o.flame??0,blink=o.blink;
 const F='font-family="Schibsted Grotesk,system-ui,sans-serif"';
 const cell=(x,y,t,c="#6b5048")=>`<text x="${x}" y="${y}" font-size="17" font-weight="500" fill="${c}" text-anchor="middle" ${F}>${t}</text>`;
 const eye=x=>blink?`<path d="M${x-17} -192q17 12 34 0" stroke="#210400" stroke-width="6" fill="none" stroke-linecap="round"/>`
  :`<ellipse cx="${x}" cy="-194" rx="${m=="shock"?25:21}" ry="${m=="shock"?29:24}" fill="#fff" stroke="#210400" stroke-width="4"/><circle cx="${x+lx}" cy="${-192+ly}" r="${m=="shock"?8:11}" fill="#210400"/><circle cx="${x+lx+4}" cy="${-197+ly}" r="3.5" fill="#fff"/>`;
 const brow={happy:["M-42 -231q22 -10 44 0","M30 -231q22 -10 44 0"],worried:["M-42 -222l42 -13","M74 -222l-42 -13"],smug:["M-42 -228h42","M30 -240q22 -10 44 2"],sad:["M-42 -220l42 -15","M74 -220l-42 -15"],shock:["M-42 -240q22 -14 44 0","M30 -240q22 -14 44 0"],strain:["M-42 -238l42 15","M74 -238l-42 15"]}[m];
 const mouth={happy:"M-8 -139q24 24 48 0",worried:"M-8 -130q12 -12 24 0t24 0",smug:"M-6 -132q28 12 46 -8",sad:"M-6 -124q22 -20 44 0",shock:"",strain:"M-8 -132h48"}[m];
 const arm=(s,p)=>`<path d="M${s*158} -150Q${(s*158+p[0])/2+s*26} ${(p[1]-150)/2+18} ${p[0]} ${p[1]}" stroke="#210400" stroke-width="11" fill="none" stroke-linecap="round"/><circle cx="${p[0]}" cy="${p[1]}" r="13" fill="#210400"/>`;
 const st=o.step||0,L=o.legs===false?"":`<path d="M-62 -34L${-62+st} -6M62 -34L${62-st} -6" stroke="#210400" stroke-width="12" stroke-linecap="round"/><ellipse cx="${-70+st}" cy="-5" rx="27" ry="10" fill="#210400"/><ellipse cx="${70-st}" cy="-5" rx="27" ry="10" fill="#210400"/>`;
 return `<g${o.legs===false?' transform="translate(0 28)"':""}>${L}
 <rect x="-162" y="-150" width="324" height="122" rx="20" fill="#c08350"/><rect x="-162" y="-68" width="324" height="12" fill="#faf1ea"/>
 <path d="M-162 -250a22 22 0 0 1 22 -22h280a22 22 0 0 1 22 22v150q0 20 -20 20t-20 -16q0 34 -22 34t-22 -30q0 18 -20 18t-20 -18q0 42 -24 42t-24 -40q0 20 -20 20t-20 -18q0 30 -21 30t-21 -30q0 16 -20 16t-20 -20q0 14 -10 14q-20 0 -20 -22z" fill="#faf9f7"/>
 <path d="M-162 -240v-10a22 22 0 0 1 22 -22h280a22 22 0 0 1 22 22v10z" fill="#ad83fe"/><rect x="-162" y="-240" width="34" height="136" fill="#ece4e1"/>
 <path d="M-128 -240v136M-56 -240v136M16 -240v26M16 -154v-10M88 -240v136M-162 -206h112M88 -206h74M-162 -172h106M88 -172h74M-162 -138h106M88 -138h74M-162 -104h324" stroke="#d3c4bc" stroke-width="2.5" fill="none"/>
 ${["A","B","C","D"].map((c,i)=>cell(-92+i*72,-250,c,"#210400")).join("")}${[1,2,3,4].map(n=>cell(-145,-217+(n-1)*34,n)).join("")}
 ${cell(-92,-217,"DRAM")}${cell(125,-217,o.price||"6.00")}${cell(-92,-149,o.err||"#REF!","#b4521c")}${cell(125,-115,"OK","#6b5048")}
 <rect x="-54" y="-154" width="140" height="48" fill="#f3ecff" stroke="#6a35e0" stroke-width="4"/><rect x="81" y="-111" width="10" height="10" fill="#6a35e0"/>
 ${eye(-20)}${eye(52)}${brow.map(d=>`<path d="${d}" stroke="#210400" stroke-width="7" fill="none" stroke-linecap="round"/>`).join("")}
 ${mouth?`<path d="${mouth}" stroke="#210400" stroke-width="6" fill="none" stroke-linecap="round"/>`:`<ellipse cx="16" cy="-130" rx="13" ry="16" fill="#210400"/>`}
 ${m=="sad"?`<path d="M70 ${-168+(o.tear||0)*46}q9 14 0 20q-9 -6 0 -20" fill="#8fb7e8"/>`:""}
 <rect x="-9" y="-332" width="18" height="62" rx="4" fill="#e57c41"/><path d="M-9 -312l18 -12M-9 -292l18 -12" stroke="#faf9f7" stroke-width="5"/>
 <path d="M0 ${-374-f*5}q${20+f*5} 26 0 40q${-20+f*5} -14 0 -40" fill="#f1ff68" stroke="#e57c41" stroke-width="5"/>
 ${arm(-1,o.la||[-196,-96])}${arm(1,o.ra||[196,-96])}${o.extra||""}</g>`};
