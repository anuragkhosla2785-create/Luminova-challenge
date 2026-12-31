// Run: node test.js   Checks every combination, so the tool never comes back empty or makes a promise it can't keep.
const fs=require("fs");
const T=new Function(["stories.js","personas.js","engine.js"].map(f=>fs.readFileSync(__dirname+"/"+f,"utf8")).join("\n")+";return{STORIES,PERSONAS,DEALS,WORRIES,INDUSTRY,answer}")();
let n=0,bad=0;const fail=(m,q)=>{bad++;if(bad<15)console.log("FAIL",m,JSON.stringify(q))};const used={},quotes=T.PERSONAS.flatMap(p=>p.says.map(o=>[p.id,o]));
for(const[role,objection]of quotes)for(const industry of Object.keys(T.INDUSTRY))for(const region of["","NA","DACH","UK","FR","EU","Other"])for(const size of["","0","1","2","3"]){
 const q={role,objection,industry,region,size},a=T.answer(q);n++;used[a.story.id]=(used[a.story.id]||0)+1;
 if(a.main.id==="unknown")fail("objection not recognised",q);
 if(a.call.length!==3||a.call.some(x=>!x))fail("needs three call sentences",q);
 for(const l of["en","de"])if(!a.mail[l].includes(a.url)||/undefined|\u2014/.test(a.mail[l]))fail("email "+l,q);
 if(a.gap&&/passed its audit with|pays back in/.test(a.reply))fail("promise",q);if(a.gap&&!a.stop)fail("gap without a stop",q);}
T.DEALS.forEach(d=>{const a=T.answer(d);console.log(d.n,"->",a.story.n,"| next:",a.next.s.n,"| worry:",a.worries.map(w=>w.id).join(","),"| gap:",a.gap,"| missing:",a.need.join("; ")||"none")});
quotes.forEach(([r,o])=>{const a=T.answer({role:r,objection:o,industry:r==="qual"?"medical":"industrial",region:"",size:""});console.log(" ",r.padEnd(7),a.main.id.padEnd(10),a.story.n.slice(0,24).padEnd(25),o.slice(0,60))});
console.log(n+" combinations, "+bad+" failures, "+Object.keys(used).length+" of "+T.STORIES.length+" stories used");process.exit(bad?1:0);
