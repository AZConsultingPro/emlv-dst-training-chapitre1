function numberValue(raw){let s=String(raw??"").trim().replace(/[\u00a0\u202f ]/g,"").replace("−","-").replace(",",".").replace(/(?:k€|%)$/,"");return /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(s)?Number(s):NaN}
function matches(raw,value,unit){return Math.abs(numberValue(raw)-value)<=(unit==="%"?0.050001:0.00001)}
const categories=["Constat chiffré","Interprétation","Hypothèse","Affirmation non démontrée","Information à vérifier"];
const classOrder=[2,0,4,1,3];
function judge(q,r){
 const d=r.draft;
 if(q.id===2&&d.reason!=="0"||q.id===10&&d.reason!=="2")return false;
 if(q.type==="cell")return r.cells.length===1&&r.cells[0]===q.answer[0];
 if(q.type==="stock"&&!(r.cells.length===2&&["1-1-1","1-1-2"].every(x=>r.cells.includes(x))))return false;
 if(q.type==="multi"&&![true,false,true,false].every((x,i)=>(d["pick"+i]==="yes")===x))return false;
 if(q.type==="diagnostic")return classOrder.every((k,i)=>d["class"+i]===EXTRA.classify[k][1])&&["fact1","fact2","fact3","hyp","check1","check2"].every(k=>(d[k]||"").trim().length>0)&&d.review==="yes";
 if(q.type==="actions")return [0,1].every(i=>["fact","action","effect","cost","metric"].every(k=>(d[k+i]||"").trim().length>0))&&d.review==="yes";
 return q.answer.every((v,i)=>matches(d["v"+i],v,q.unit));
}
function solve(q,r){
 const ok=judge(q,r);r.tries++;
 if(ok&&!r.success){if(q.type==="diagnostic"||q.type==="actions")r.success="E";
 else if(!r.solution){r.success=(r.hints||r.reveal)?"I":"A";r.first=r.tries===1&&r.success==="A"}}
 return ok;
}
