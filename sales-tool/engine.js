// The thinking part of the tool. No screen code here, so it can be tested on its own and reused by a Slack agent.
// Order matters: the first worry found decides the answer. "gap" = no public story proves it, so the rep must say so.
const WORRIES = [
{id:"payback",gap:1,label:"proof of payback",re:/money back|pay ?back|\broi\b|return on|pay for itself|amortis/i,
 en:"I can't prove a payback time from a published story today, and I would rather say so than stretch one.",
 de:"Eine Amortisationszeit kann ich Ihnen heute mit keinem veröffentlichten Bericht belegen, und das sage ich lieber offen."},
{id:"licence",gap:1,label:"the price of the software",re:/what does it cost|how much (is|does)|licen[cs]e|too expensive|your price|no budget|budget/i,
 en:"The price depends on your set-up, so I would rather give you a proper figure than a guess.",
 de:"Der Preis hängt von Ihrem Umfang ab. Ich nenne Ihnen lieber eine belastbare Zahl als eine Schätzung."},
{id:"validate",gap:1,label:"how the software would be validated",re:/validat/i,
 en:"Validation needs a proper answer from our quality people, so I won't guess at it on this call.",
 de:"Zur Validierung brauchen Sie eine fundierte Antwort von unseren Qualitätsfachleuten, deshalb rate ich hier nicht."},
{id:"audit",gap:1,label:"proof for an audit",re:/audit|13485|certif|\bmdr\b|\bfda\b|regulat/i,
 en:"I don't have a published story that shows an audit passed because of our software. What I can show is how a company got its supplier evidence ready faster.",
 de:"Mir liegt kein veröffentlichter Bericht vor, der ein bestandenes Audit auf unsere Software zurückführt. Ich kann Ihnen aber zeigen, wie ein Unternehmen seine Lieferantennachweise schneller bereitstellt."},
{id:"security",label:"data security",re:/secur|cloud|data safe|hack|gdpr|itar|server/i,
 en:"That is the right question to ask early. Luminovo is certified to ISO 27001, the security standard, and your IT team can see the certificate.",
 de:"Diese Frage sollte man früh stellen. Luminovo ist nach ISO 27001 zertifiziert, und Ihre IT kann das Zertifikat einsehen."},
{id:"havequote",label:"already has quoting software",re:/calcuquote|quotecq|quotewin|cetec|quot(e|ing) (software|tool|system)|already (have|use) .*quot/i,
 en:"Then you know what a good tool should do. The useful question is what your team still does by hand around it.",
 de:"Dann wissen Sie, was ein gutes Tool können muss. Entscheidend ist, was Ihr Team drumherum noch von Hand macht."},
{id:"havetool",label:"already has a risk tool",re:/risk tool|siliconexpert|z2data|compliance tool/i,
 en:"Then keep your risk tool. Risk and cost are two different questions, and I would look at the second one.",
 de:"Dann behalten Sie Ihr Risikotool. Risiko und Kosten sind zwei verschiedene Fragen, und ich würde mir die zweite ansehen."},
{id:"portal",label:"customers and a portal",re:/portal/i,
 en:"Customers won't use a portal because we like it. They use it when it gets them a price sooner.",
 de:"Kunden nutzen ein Portal nicht uns zuliebe. Sie nutzen es, wenn sie dadurch schneller einen Preis bekommen."},
{id:"suppliers",label:"how suppliers perform",re:/supplier(s)?.{0,20}(perform|late|unreliable|quality)|too many suppliers/i,
 en:"Then the first step is one set of numbers that you and your suppliers both accept.",
 de:"Dann ist der erste Schritt ein Satz Kennzahlen, den Sie und Ihre Lieferanten gemeinsam akzeptieren."},
{id:"emailprice",label:"asking suppliers by email",re:/e-?mail/i,
 en:"Keep the suppliers you trust. The question is what you miss from the ones who don't answer in time.",
 de:"Behalten Sie die Lieferanten, denen Sie vertrauen. Die Frage ist, was Ihnen von denen entgeht, die nicht rechtzeitig antworten."},
{id:"early",label:"seeing the cost too late",re:/development|\bdesign|too late|only see|finished|early/i,
 en:"Then the point is when you see the cost. It helps only while the design can still change.",
 de:"Dann geht es um den Zeitpunkt. Die Kosten helfen Ihnen nur, solange sich das Design noch ändern lässt."},
{id:"risk",label:"part shortages and end of life",re:/risk(?! tool)|shortage|obsole|discontinued|end of life|\beol\b|lead time|redesign|moved since|prices? (change|move)|before we can buy/i,
 en:"Then the question is when you find out: before your price goes out, or after.",
 de:"Dann ist die Frage, wann Sie davon erfahren: bevor Ihr Preis rausgeht oder danach."},
{id:"setup",label:"a slow start",re:/slow us down|half a year|months to|roll ?-?out|implement|set ?-?up|too busy|\bit (team|project|resource)|no time/i,
 en:"That is a fair worry. Nobody can lose half a year, so start with one parts list and judge it on that.",
 de:"Diese Sorge ist berechtigt. Niemand kann ein halbes Jahr verlieren, also fangen Sie mit einer Stückliste an und urteilen Sie danach."},
{id:"judgement",label:"trust in people's know-how",re:/by heart|experience|expert|know every|trust (the )?software|accura|wrong part|mistake|judg|quality of/i,
 en:"What your people know is the part no software replaces. The aim is to take away the searching and leave them the decisions.",
 de:"Das Wissen Ihrer Leute ersetzt keine Software. Es geht darum, ihnen das Suchen abzunehmen und die Entscheidungen zu lassen."},
{id:"change",label:"learning something new",re:/new (software|tool|system)|another (tool|system)|learn|training|switch|change|won.t use|adopt|resist/i,
 en:"Most teams feel that way at first. The people who will use it should be the ones who test it.",
 de:"So geht es am Anfang den meisten Teams. Testen sollten es deshalb die Menschen, die damit arbeiten werden."},
{id:"cost",label:"part cost",re:/cost|price|saving|margin|cheaper/i,
 en:"Then let us talk about cost, and check your prices against the market on a few real parts.",
 de:"Dann sprechen wir über die Kosten und prüfen Ihre Preise an ein paar echten Bauteilen gegen den Markt."},
{id:"win",label:"losing orders",re:/los(e|ing|t) (orders|business|deals|customers)|win (more|rate)|competitor/i,
 en:"Then speed matters only if it wins you orders, so let us look at the ones you lost.",
 de:"Dann zählt Geschwindigkeit nur, wenn sie Aufträge bringt. Schauen wir uns also die verlorenen an."},
{id:"speed",label:"slow quotes",re:/slow|too long|faster|turnaround|overtime|evening|deadline/i,
 en:"Then the useful question is how much of that time is searching and typing, and how much is real judgement.",
 de:"Dann ist die Frage, wie viel dieser Zeit auf Suchen und Tippen entfällt und wie viel auf echte Beurteilung."},
{id:"capacity",label:"not enough people",re:/capacity|hire|headcount|too many (requests|rfqs)|staff|busy/i,
 en:"Then the test is simple: can the same team answer more requests?",
 de:"Dann ist der Test einfach: Kann dasselbe Team mehr Anfragen beantworten?"},
{id:"fine",label:"nothing is broken",re:/works fine|happy with|no problem|not broken|nothing wrong|already hit|good enough|don.t need/i,
 en:"If it works, I would not change it for the sake of it. The question is whether it still works when requests go up.",
 de:"Wenn es funktioniert, würde ich es nicht ohne Grund ändern. Die Frage ist, ob es noch funktioniert, wenn die Anfragen steigen."},
{id:"small",label:"too small",re:/too small|small (company|team|shop)|only \w+ people/i,
 en:"Size is a fair point. Some of the customers in the public stories have fewer than 30 people.",
 de:"Die Größe ist ein berechtigter Punkt. Einige Kunden in den veröffentlichten Berichten haben weniger als 30 Mitarbeitende."},
{id:"large",label:"too big or complex",re:/too (big|large|complex)|several (plants|sites)|global/i,
 en:"With several sites, I would start with one team and let the others see the result.",
 de:"Bei mehreren Standorten würde ich mit einem Team beginnen und die anderen das Ergebnis sehen lassen."},
{id:"haveerp",label:"already has an ERP or Excel",re:/\berp\b|\bsap\b|excel|spreadsheet|own tool|already (have|use)|email/i,
 en:"You can keep that. The question is what still gets typed or searched by hand between your systems.",
 de:"Das können Sie behalten. Die Frage ist, was zwischen Ihren Systemen noch von Hand getippt oder gesucht wird."},
{id:"ai",label:"AI",re:/\bai\b|artificial|chatgpt|copilot|claude/i,
 en:"I would judge AI on one real job, with a person checking the result.",
 de:"Ich würde KI an einer echten Aufgabe messen, mit einem Menschen, der das Ergebnis prüft."}
];
const UNKNOWN={id:"unknown",label:"not recognised",
 en:"That is a good point, and I want to give you a proper answer, not a quick one.",
 de:"Das ist ein guter Punkt, und ich möchte Ihnen eine fundierte Antwort geben, keine schnelle."};
const INDUSTRY={industrial:"industrial electronics",sensors:"sensors and automation",medical:"medical devices",automotive:"automotive",aerospace:"aerospace and defence",consumer:"consumer products",energy:"energy"};
const NEAR={sensors:"industrial",industrial:"sensors"};
const band=z=>z<100?0:z<500?1:z<2000?2:3;

function findStory(q){
 const who=PERSONAS.find(p=>p.id===q.role);
 const worries=WORRIES.filter(w=>w.re.test(q.objection));
 const main=worries[0]||UNKNOWN;
 // The worry that picks the story: the first one any story can speak to. "We have a risk tool, our problem is cost" is about cost.
 const has=id=>worries.some(w=>w.id===id);
 const lead=worries.find(w=>STORIES.some(s=>s.g.includes(w.id))&&!(w.id==="havetool"&&(has("cost")||has("early")))&&!(w.id==="payback"&&has("audit")));
 const ranked=STORIES.map(s=>{
  let p=0;const why=[];
  worries.forEach(w=>{if(s.g.includes(w.id)){p+=w===lead?6:2;why.push(w.label)}});
  const fit=[];
  if(s.t===who.t){p+=5;fit.push(who.t==="EMS"?"also a factory":"also makes its own products")}
  if(s.i[0]===q.industry){p+=6;fit.push("same industry")}
  else if(s.i.includes(q.industry)){p+=4;fit.push("works in this industry")}
  else if(NEAR[q.industry]&&s.i.includes(NEAR[q.industry]))p+=2;
  if(s.p.includes(q.role)){p+=2;fit.push("speaks to this contact")}
  if(q.region&&s.r===q.region){p+=2;fit.push("same region")}
  if(q.size!==""&&s.z&&band(s.z)===+q.size){p+=2;fit.push("similar size")}
  p+={S:1.5,M:.5,W:0}[s.e];
  return{s,p,why,fit}}).sort((a,b)=>b.p-a.p);
 return{who,worries,main,ranked,best:ranked[0],next:ranked[1]};
}
function answer(q){
 const r=findStory(q),s=r.best.s,m=r.main,w=r.who,url=B+s.u,gap=!!m.gap;
 // With two gaps (payback and audit), answer both. Never let one hide the other.
 const know=m.id==="setup"&&r.worries.some(x=>x.id==="judgement");   // "my experts know it all, and we have no time"
 const both={en:"What your people know is the part no software replaces, so they should be the ones to judge it. And nobody can lose half a year, so start with one parts list.",de:"Das Wissen Ihrer Leute ersetzt keine Software, deshalb sollten gerade sie das Ergebnis beurteilen. Und niemand kann ein halbes Jahr verlieren, also fangen Sie mit einer Stückliste an."};
 const say=l=>know?both[l]:gap?r.worries.filter(x=>x.gap).slice(0,2).map(x=>x[l]).join(" "):m[l];
 const need=[];                                   // what a better case study would have to show
 if(gap)r.worries.filter(x=>x.gap).forEach(x=>need.push(x.label));
 if(s.t!==w.t)need.push(w.t==="EMS"?"a factory, not a brand":"a brand that makes its own products, not a factory");
 if(!s.i.includes(q.industry))need.push("a customer in "+INDUSTRY[q.industry]);
 if(r.worries.length&&!r.best.why.length&&!gap)need.push("an answer to "+m.label);
 const out={...r,story:s,url,gap,need,
  call:[s.who,s.en,w.ask.en],
  reply:[say("en"),s.en,s.len].join(" "),
  stop:m===UNKNOWN?"The tool did not recognise this objection. Ask a colleague before you answer it.":gap?`No public case study gives ${r.worries.filter(x=>x.gap).map(x=>x.label).join(" or ")}. Say so. Use the story below to open the conversation, not as proof.`:""};
 const flags=[];
 if(gap)flags.push("Send nothing that suggests a payback, price or audit result. Ask the account owner first.");
 if(s.t!==w.t)flags.push("This story is about a different kind of company. Say that on the call.");
 if(s.e==="W")flags.push("The evidence in this story is weak. Use it as an example, never as proof.");
 (s.f||[]).forEach(f=>flags.push(f));
 if(m.id==="havequote")flags.push("If they name a rival, use the battlecard for that rival.");
 if(q.region==="FR")flags.push("The buyer is in France. Decide whether English is right, or have the email translated by a person.");
 flags.push(s.checked?"Open the source before you quote a number.":"This story comes from the case study file and has not been read again on the live page. Open the source first.");
 flags.push("Have a German speaker read the German email before it is first used.");
 out.flags=flags;
 out.mail={
  en:`Subject: ${gap?"Your question, and an honest answer":"The example from our call"}\n\nHello [name],\n\nThank you for your time today.\n\n${say("en")}\n\n${s.en} ${s.len}\n\nYou can read the full story here: ${url}\n\n${w.ask.en}\n\nBest regards,\n[your name]`,
  de:`Betreff: ${gap?"Ihre Frage und eine ehrliche Antwort":"Das Beispiel aus unserem Gespräch"}\n\nGuten Tag [Name],\n\nvielen Dank für das Gespräch heute.\n\n${say("de")}\n\n${s.de} ${s.lde}\n\nDen ganzen Bericht finden Sie hier: ${url}\n\n${w.ask.de}\n\nMit freundlichen Grüßen\n[Ihr Name]`};
 return out;
}
const DEALS=[
{n:"Deal A: Ohio factory",industry:"industrial",role:"ops",region:"NA",size:"1",objection:"My two estimators know every part by heart. New software would slow us down for half a year."},
{n:"Deal B: German sensor maker",industry:"sensors",role:"oembuy",region:"DACH",size:"2",objection:"We already have a risk tool. Our problem is cost, and we only see it when development is finished."},
{n:"Deal C: French ventilator maker",industry:"medical",role:"qual",region:"FR",size:"1",objection:"Show me a medical device maker that passed its audit with your software and got its money back within a year."}];
