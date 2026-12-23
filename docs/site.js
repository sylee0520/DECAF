const data=[[61.7, 7.8, 38.2, 52.5, 58.8], [84.5, 15.6, 44.3, 55.0, 62.3], [84.1, 55.2, 47.7, 45.1, 61.4], [65.3, 28.8, 51.2, 54.4, 64.5], [66.4, 45.3, 52.2, 56.6, 64.7], [80.4, 45.5, 48.8, 40.5, 57.9], [89.1, 54.7, 51.3, 57.5, 68.3], [92.7, 57.5, 56.7, 57.5, 77.3], [6.8, 3.4, 40.3, 638.1, 100.3], [46.7, 12.2, 191.5, 566.1, 120.2], [75.3, 105.3, 257.9, 668.3, 274.7], [15.8, 18.7, 158.6, 588.7, 140.3], [17.3, 17.2, 165.9, 597.3, 187.2], [110.7, 122.7, 310.4, 654.7, 288.2], [53.7, 75.4, 270.3, 661.5, 259.4], [45.9, 51.1, 145.7, 464.9, 146.7]];
document.querySelector('#abstract').textContent="For an agent with a fixed budget, the cost of searching for a cheaper sequence of tool calls can exceed the savings from executing it. We introduce DECAF, a plan-graph planner that charges deliberation and execution to the same task budget. DECAF expands a graph of candidate plans until it finds a route to the goal or reaches a planning limit. It selects a feasible route by trading discounted progress scores against action costs, then uses observed progress to decide when to repair the remaining plan. Across five benchmarks without a spending cap, DECAF improves mean accuracy by 4.2 percentage points over TAPE, a fixed-breadth plan-graph planner, at 0.65 times its mean token cost. Under identical per-task caps, DECAF improves accuracy and reduces spending on every benchmark relative to capped TAPE. On AppWorld, a 12.3-point gap persists even when both planners can submit a best-effort answer at the cap.";
const q=s=>document.querySelector(s),budget=q('#budget')
function update(){
const v=+budget.value
q('#amount').textContent=v.toFixed(1)+'¢'
document.querySelectorAll('.track').forEach((el,i)=>{el.style.setProperty('--pos',v/6*100+'%');el.classList.toggle('over',v<[2,4.5][i])})
q('#decision').textContent=v<2?'Neither route fits the remaining budget.':(v<4.5?'Only the app query fits.':'Both fit. The app query saves 2.5¢.')+' Remaining after payment: '+(v-2).toFixed(1)+'¢.'
}
budget.oninput=update;update()
const names=['ALFWorld','Sokoban','MuSiQue','MCP-Universe','AppWorld'],methods=['ReAct','Plan-and-Act','CATS','BATS','BAVT','RAP','TAPE','DECAF']
names.forEach((name,i)=>{const b=document.createElement('button');b.textContent=name;b.onclick=()=>select(i);q('#tabs').append(b)})
function select(i){
Array.from(q('#tabs').children).forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
let top=Math.max(...data.slice(8).map(a=>a[i]))
const cell=(n,max,unit)=>'<td><span>'+n.toFixed(1)+unit+'</span><i><b style="width:'+100*n/max+'%"></b></i></td>'
q('#chart').innerHTML='<table><thead><tr><th>Planner</th><th>Accuracy</th><th>Token cost / task</th></tr></thead><tbody>'+[7,6,0,1,2,3,4,5].map(k=>'<tr class="'+(k===7?'best':'')+'"><td>'+methods[k]+'</td>'+cell(data[k][i],100,'%')+cell(data[k+8][i],top,'¢')+'</tr>').join('')+'</tbody></table>'
const diff=data[7][i]-data[6][i]
q('#insight').textContent='On '+names[i]+', DECAF '+(diff?'improves accuracy by '+diff.toFixed(1)+' percentage points over TAPE':'matches TAPE’s accuracy')+' and reduces token cost by '+((1-data[15][i]/data[14][i])*100).toFixed(1)+'%.'
}
select(4)
q('#copy').onclick=async()=>{const el=q('#bib');try{await navigator.clipboard.writeText(el.textContent);q('#copy').textContent='Copied!'}catch{window.getSelection().selectAllChildren(el);q('#copy').textContent=document.execCommand('copy')?'Copied!':'Text selected'}setTimeout(()=>q('#copy').textContent='Copy BibTeX',2000)}
function highlight(){let links=[...document.querySelectorAll('nav a')],active=links.filter(l=>q(l.hash).getBoundingClientRect().top<=120).pop()||links[0];if(innerHeight+scrollY>=document.documentElement.scrollHeight-5)active=links.at(-1);links.forEach(l=>l.classList.toggle('on',l===active))}
addEventListener('scroll',highlight);highlight()
