// Fonctions communes : chargement, totaux, tableau
const fmt=n=>(+n||0).toLocaleString('fr-FR');
const load=()=>fetch('data.json?'+Date.now()).then(r=>r.json());
function totals(d){
  const m=d.months.map((_,i)=>d.apps.reduce((s,a)=>s+(+a.paid[i]||0),0));
  return{m,ag:d.agence.map(x=>+x||0),rest:m.map((v,i)=>v-(+d.agence[i]||0))};
}
function table(d,edit){
  const t=totals(d);let last='';
  let h='<table><thead><tr><th>Étage</th><th>App.</th>'+d.months.map(x=>`<th>${x}</th>`).join('')+'</tr></thead><tbody>';
  d.apps.forEach((a,k)=>{
    h+=`<tr data-n="${a.n}" data-late="${a.paid.some(v=>!(v>0))?1:0}"><td>${a.etage!==last?a.etage:''}</td><th>${a.n}</th>`;last=a.etage;
    a.paid.forEach((v,i)=>h+=edit
      ?`<td><input type="number" min="0" value="${v||''}" placeholder="0" aria-label="App ${a.n}, ${d.months[i]}" data-k="${k}" data-i="${i}"></td>`
      :`<td class="${v>0?'ok':'no'}">${v>0?'✅ '+fmt(v):'❌ Non payé'}</td>`);
    h+='</tr>';});
  const row=(l,arr)=>`<tr><th colspan="2">${l}</th>${arr.map(v=>`<td>${fmt(v)}</td>`).join('')}</tr>`;
  const ag=edit?`<tr><th colspan="2">Paiement agence</th>${d.agence.map((v,i)=>`<td><input type="number" min="0" value="${v}" data-ag="${i}" aria-label="Agence, ${d.months[i]}"></td>`).join('')}</tr>`:row('Paiement agence',t.ag);
  return h+'</tbody><tfoot>'+row('Total collecté',t.m)+ag+row('Reste',t.rest)+'</tfoot></table>';
}
