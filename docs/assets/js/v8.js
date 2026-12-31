/* v8 (31/12/2026): carrossel de teste, aba "Teste grátis", simulador até a prova e botões de contato.
   Lê as tabelas da página por window.EM (exportado no fim do script principal de index.html).
   Um combo novo na tabela P aparece sozinho no carrossel, no raio-x e no simulador. */
(()=>{
const EM=window.EM;if(!EM)return;
const {P,brl,fmt,ficha,ANK,AVULSAS,MO}=EM,$=id=>document.getElementById(id);
/* venda pausada fica fora das listas daqui, como no leque da home; a amostra dela continua na aba de baixar */
const PAUSA=["seedf-pedagogia"],vend=EM.vend.filter(k=>!PAUSA.includes(k));
const WA="https://wa.me/message/3TFK2S6QJOOJG1",IG="https://www.instagram.com/editalmapeado.oficial",TT="https://www.tiktok.com/@edital.mapeado";

/* ---------- carrossel ---------- */
const SETA=d=>`<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d<0?"M12.5 4l-6 6 6 6":"M7.5 4l6 6-6 6"}"/></svg>`;
function crs(track){if(!track||track.dataset.crs)return;track.dataset.crs="1";
 track.classList.remove("leque","teste","l4","art");track.classList.add("crs-t");
 const box=document.createElement("div");box.className="crs";track.before(box);
 const mk=(c,l,d)=>{const b=document.createElement("button");b.type="button";b.className="crs-b "+c;b.setAttribute("aria-label",l);b.innerHTML=SETA(d);
  b.onclick=()=>track.scrollBy({left:d*Math.max(232,Math.round(track.clientWidth*.78)),behavior:MO?"smooth":"auto"});return b};
 const p=mk("p","Ver os anteriores",-1),n=mk("n","Ver os próximos",1);box.append(p,track,n);
 const up=()=>{const max=track.scrollWidth-track.clientWidth-2;p.disabled=track.scrollLeft<=2;n.disabled=track.scrollLeft>=max;
  box.classList.toggle("s",p.disabled);box.classList.toggle("e",n.disabled);box.classList.toggle("fit",max<=0)};
 track.addEventListener("scroll",up,{passive:true});addEventListener("resize",up);if(window.ResizeObserver)new ResizeObserver(up).observe(track);up();track._up=up}

/* ---------- aba Teste grátis ---------- */
/* chave da amostra para baixar em amostras/?b=CHAVE (só os combos que têm arquivo de amostra) */
const AM={"receita-auditor":"rfb","receita-analista":"analista","pcto-oficial":"pcto","pmpe-soldado":"pmpe","pf-agente-escrivao":"pf","prf-policial-rodoviario":"prf","gm-imperatriz":"gmi","bb-escriturario":"bb","bnb-analista-bancario":"bnb","bcb-tecnico":"bcbtec","seedf-pedagogia":"seedf"};
/* o raio-x tem uma questão por disciplina destes concursos */
const RX=["receita-auditor","receita-analista","pmpe-soldado","prf-policial-rodoviario","pf-agente-escrivao","pcto-oficial","pol-penal-pe","gm-imperatriz","bb-escriturario","bnb-analista-bancario","bcb-auditor-supervisao","bcb-tecnico"];
const TD={sel:"iso",tab:"aqui",rx:""};
const naAba=()=>$("v-anki").classList.contains("on");
const keyDe=a=>{const h=(a.getAttribute("href")||"").slice(1);return P[h]?h:"iso"};

const l2=$("leque2"),pick=$("tdpick");
if(l2&&pick){
 /* o seletor da aba é a mesma fila da home, com as isoladas na frente */
 const its=[...l2.children].map(a=>a.cloneNode(true));const iso=its.find(a=>keyDe(a)==="iso");if(iso){its.splice(its.indexOf(iso),1);its.unshift(iso)}
 its.forEach(a=>{a.dataset.ev="teste-"+keyDe(a);pick.append(a)});
 [l2,pick].forEach(crs)}

function marca(){if(!pick)return;[...pick.children].forEach(a=>{const on=keyDe(a)===TD.sel;a.toggleAttribute("aria-current",on);const g=a.querySelector(".go");if(g)g.textContent=on?"Testando":"Testar"});
 const nx=$("tdnext");if(!nx)return;const k=TD.sel,p=P[k];
 if(p){const am=AM[k],rx=RX.includes(k);
  nx.innerHTML=`<p>Gostou dos cards do ${p.curto.replace("Combo","combo")}?</p><a class="btn y sm" href="#${k}" data-ev="teste-ver-combo">Ver o combo, ${brl(p.valor)}</a>`
   +(am?`<a class="btn alt sm" href="amostras/?b=${am}" data-ev="teste-baixar-combo">Baixar a amostra</a>`:"")
   +(rx?`<a class="btn alt sm" href="raio-x/?c=${k}" data-ev="teste-raiox-combo">Fazer o raio-x</a>`:"")}
 else nx.innerHTML=`<p>Gostou? Leve esta disciplina para o seu Anki.</p><a class="btn y sm" href="amostras/" data-dl data-ev="teste-baixar-isolada">Baixar a amostra</a><a class="btn alt sm" href="#avulsas" data-ev="teste-ver-isoladas">Ver as ${AVULSAS.length} isoladas, R$ 50 cada</a>`}

function aplica(rola){if(!naAba())return;aba("aqui");const k=TD.sel;
 if(P[k]){if(ANK.ctx!==k||ANK.key!==k){ANK.ctx=k;$("ankchips").hidden=true;EM.ankStart(k,0)}}
 else if(ANK.ctx!=="iso"||!String(ANK.key).startsWith("iso-")){ANK.ctx="iso";EM.ankStart(ANK.iso,0)}
 marca();
 if(pick){const on=pick.querySelector("[aria-current]");if(on){const d=on.offsetLeft-pick.offsetLeft-Math.max(0,(pick.clientWidth-on.offsetWidth)/2);pick.scrollTo({left:d,behavior:"auto"})}}
 if(rola){const w=$("ank-page"),y=Math.round(scrollY+w.getBoundingClientRect().top-150);requestAnimationFrame(()=>scrollTo({top:y,behavior:MO?"smooth":"auto"}))}}

function aba(t){TD.tab=t;document.querySelectorAll(".tdtabs button").forEach(b=>b.setAttribute("aria-selected",b.dataset.td===t));
 ["aqui","raiox","baixar"].forEach(x=>{const p=$("tdp-"+x);if(p)p.hidden=x!==t});
 if(t==="aqui"&&pick&&pick._up)pick._up()}

/* raio-x: escolhe o concurso e o botão já leva a ele */
const rxb=$("tdrx");
if(rxb){rxb.innerHTML=RX.filter(k=>P[k]).map(k=>`<button type="button" data-k="${k}" aria-pressed="false">${P[k].titulo.replace(": "," · ")}</button>`).join("");
 rxb.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;TD.rx=TD.rx===b.dataset.k?"":b.dataset.k;
  [...rxb.children].forEach(x=>x.setAttribute("aria-pressed",x.dataset.k===TD.rx));
  const go=$("tdrxgo");go.href="raio-x/"+(TD.rx?"?c="+TD.rx:"");go.textContent=TD.rx?"Fazer o raio-x: "+P[TD.rx].curto.replace("Combo ",""):"Fazer o raio-x agora"})}
/* amostras para baixar: cada botão abre a página de amostras já na linha do arquivo */
const BX=`<span><svg viewBox="0 0 20 20" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 3v10M5.5 9l4.5 4.5L14.5 9M4 17h12"/></svg>Anki</span>`;
if($("tddl-c"))$("tddl-c").innerHTML=EM.vend.filter(k=>AM[k]).map(k=>`<a href="amostras/?b=${AM[k]}" data-ev="teste-dl-${k}"><b>${P[k].titulo.replace(": "," · ")}</b>${BX}</a>`).join("");
if($("tddl-i"))$("tddl-i").innerHTML=AVULSAS.map(a=>`<a href="amostras/?b=iso-${a[4].slice(0,2)}" data-ev="teste-dl-iso-${a[4].slice(0,2)}"><b>${a[0]}</b>${BX}</a>`).join("");

document.addEventListener("click",e=>{const t=e.target;if(!t.closest)return;
 const tb=t.closest(".tdtabs button");if(tb){aba(tb.dataset.td);return}
 /* cartão do carrossel (na home ou na aba): abre o teste daquele edital aqui mesmo */
 const a=t.closest(".crs-t a.lq");if(a){e.preventDefault();TD.sel=keyDe(a);if(naAba())aplica(true);else location.hash="anki";return}
 /* "Testar 8 cards agora" nas isoladas e qualquer outro atalho para uma disciplina */
 if(t.closest("[data-ank]"))TD.sel="iso";
 const d=t.closest("[data-dl]");if(d&&String(ANK.key).startsWith("iso-"))d.href="amostras/?b="+ANK.key});
addEventListener("hashchange",()=>aplica(false));
if(naAba())aplica(false);else marca();

/* ---------- contagem por concurso: quanto tempo falta e o que vem no combo ---------- */
/* datas de prova que o próprio site já informa na página de cada combo. Sem data aqui = pré-edital ou data não divulgada.
   Regra da casa: nada de meta de "cards por dia" em lugar nenhum do site. */
const DT={"receita-auditor":[2027,2,21],"receita-analista":[2027,2,21],"pmpe-soldado":[2027,1,21],"pol-penal-pe":[2027,2,21],"gm-imperatriz":[2027,3,4],"bcb-auditor-supervisao":[2027,3,11],"bcb-tecnico":[2027,3,11],"seedf-pedagogia":[2027,4,16]};
(()=>{const s=$("pl-s");if(!s)return;
 const val=(k,r)=>{const f=ficha(k).find(x=>r.test(x[0]));return f?f[1]:""};
 const ks=vend.filter(k=>val(k,/^Cards/));if(!ks.length)return;
 s.innerHTML=ks.map(k=>`<option value="${k}">${P[k].titulo}</option>`).join("");
 const h=new Date(),h0=new Date(h.getFullYear(),h.getMonth(),h.getDate());
 const dias=k=>{const d=DT[k];return d?Math.max(0,Math.round((new Date(d[0],d[1],d[2])-h0)/864e5)):0};
 const dma=d=>String(d[2]).padStart(2,"0")+"/"+String(d[1]+1).padStart(2,"0")+"/"+d[0];
 const up=()=>{const k=s.value,p=P[k],D=dias(k),W=Math.floor(D/7);
  $("pl-nums").innerHTML=[[val(k,/^Cards/),"cards"],[val(k,/^Disciplinas/),"disciplinas"],[val(k,/^Quest/),"questões reais"]].filter(x=>x[0]).map(x=>`<div><b class="num">${x[0]}</b><span>${x[1]}</span></div>`).join("");
  const go=$("pl-go");go.href="#"+k;go.textContent="Ver o "+p.curto.replace("Combo","combo")+", "+brl(p.valor);
  if(D>0){$("dias").textContent=D;$("pl-bl").textContent="dias até a prova";$("pl-sub").textContent="Prova prevista para "+dma(DT[k])+". A data pode mudar.";
   $("pl-wk").hidden=false;$("pl-wk").innerHTML=Array.from({length:Math.min(W,40)},(_,i)=>`<i style="--i:${i}"></i>`).join("");
   $("pl-msg").innerHTML=`São <b>${W}</b> ${W===1?"semana":"semanas"} de revisão pela frente. Cada quadrado é uma semana: quanto antes o primeiro card, mais vezes o Anki traz o conteúdo de volta até lá.`}
  else{$("dias").textContent="?";$("pl-bl").textContent=/pré-edital/.test(p.cod)?"o edital ainda não saiu":"data da prova a confirmar";
   $("pl-sub").textContent=/pré-edital/.test(p.cod)?"Combo pré-edital, montado pelo programa do último edital do cargo.":"A página do combo traz o que já foi publicado sobre este concurso.";
   $("pl-wk").hidden=true;$("pl-wk").innerHTML="";
   $("pl-msg").innerHTML="Sem data marcada, o tempo joga a seu favor: o que você responder agora o Anki continua trazendo de volta, e a base já está revisada quando a data sair."}};
 s.addEventListener("change",up);
 /* a contagem animada da página escreve em #dias uma vez, quando a faixa aparece: refaz a conta depois dela */
 if(window.IntersectionObserver){const io=new IntersectionObserver(es=>{if(es[0].isIntersecting){io.disconnect();setTimeout(up,1000)}},{threshold:.5});io.observe($("count"))}
 up()})();

/* ---------- selo do topo e entrada das seções ---------- */
(()=>{const h=document.querySelector("#v-inicio .h2top h1");if(h){const b=document.createElement("p");b.className="hbadge";
 b.innerHTML=`<span><b>${vend.length}</b> combos por edital</span><i>·</i><span><b>${AVULSAS.length}</b> disciplinas isoladas</span><i>·</i><span>questão real com <b>banca, órgão e ano</b></span>`;h.before(b)}
 if(!MO||!window.IntersectionObserver)return;
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);e.target.classList.add("in")}}),{rootMargin:"0px 0px -8% 0px"});
 [".ba>div",".why>div",".guar",".plano>div",".tdb .crs","#v-inicio .faq details","#areas>.arf"].forEach(q=>document.querySelectorAll("#v-inicio "+q.replace("#v-inicio ","")).forEach((e,i)=>{
  if(e.getBoundingClientRect().top<innerHeight)return;e.classList.add("rvl");e.style.setProperty("--rd",Math.min(i,4));io.observe(e)}))})();

/* ---------- contato: WhatsApp, Instagram e TikTok ---------- */
const ICO={
 wa:`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 1.67c2.2 0 4.26.86 5.82 2.42a8.2 8.2 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23-1.48 0-2.93-.39-4.19-1.15l-.3-.17-3.12.82.83-3.04-.2-.32a8.2 8.2 0 0 1-1.26-4.38c.01-4.54 3.7-8.24 8.25-8.24zM8.53 7.33c-.16 0-.43.06-.66.31-.22.25-.87.86-.87 2.07 0 1.22.89 2.39 1 2.56.14.17 1.76 2.67 4.25 3.73.59.27 1.05.42 1.41.53.59.19 1.13.16 1.56.1.48-.07 1.46-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.07-.1-.23-.16-.48-.27-.25-.14-1.47-.74-1.69-.82-.23-.08-.37-.12-.56.12-.16.25-.64.81-.78.97-.15.17-.29.19-.53.07-.26-.13-1.06-.39-2-1.23-.74-.66-1.23-1.47-1.38-1.72-.12-.24-.01-.39.11-.5.11-.11.27-.29.37-.44.13-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.11-.56-1.35-.77-1.84-.2-.48-.4-.42-.56-.43-.14 0-.3-.01-.47-.01z"/></svg>`,
 ig:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" aria-hidden="true"><rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5.2"/><circle cx="12" cy="12" r="4.1"/><circle cx="17.3" cy="6.7" r="1.2" fill="currentColor" stroke="none"/></svg>`,
 tt:`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5 2.59 2.59 0 0 1-2.59-2.59 2.59 2.59 0 0 1 3.37-2.47V9.66a5.69 5.69 0 0 0-.78-.05 5.7 5.7 0 0 0-5.69 5.7A5.7 5.7 0 0 0 9.86 21a5.7 5.7 0 0 0 5.68-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48z"/></svg>`};
const REDES=[["ig",IG,"Instagram do Edital Mapeado","instagram"],["tt",TT,"TikTok do Edital Mapeado","tiktok"],["wa",WA,"Falar com a gente no WhatsApp","whatsapp"]];
const elo=(r,onde)=>`<a class="s-${r[0]}" href="${r[1]}" target="_blank" rel="noopener" aria-label="${r[2]}" title="${r[2]}" data-ev="${r[3]}-${onde}">${ICO[r[0]]}</a>`;
const dock=document.createElement("div");dock.className="sdock";dock.setAttribute("role","group");dock.setAttribute("aria-label","Contato e redes");
dock.innerHTML=REDES.map(r=>elo(r,"flutuante")).join("");document.body.append(dock);
if($("soc"))$("soc").innerHTML=[REDES[2],REDES[0],REDES[1]].map(r=>elo(r,"rodape")).join("");
})();
