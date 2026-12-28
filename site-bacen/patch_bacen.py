#!/usr/bin/env python3
"""Aplica o combo do Banco Central (Auditor Perfil 1 Supervisão, SÓ ele; Técnico fica fora até aviso) ao docs/index.html do site.
Uso: python3 patch_bacen.py <docs/index.html de entrada> <config.json> <saida.html>
Cada troca exige exatamente 1 ocorrência (assert). NÃO publica nada: a saída vai para onde você mandar.
config.json: {"auditor1":{"buy":"https://pay.hotmart.com/...","bd":[[disciplina,cards,reais,parte],...]}}
Preço (R$ 200 / R$ 150) e cupom EDITAL10 (10%) definidos pelo Douglas em 28/12/2026. Só rodar com a versão FINAL (contagens) e o checkout aprovado.
"""
import sys,json
src,cfgp,out=sys.argv[1:4]
s=open(src,encoding='utf-8').read(); C=json.load(open(cfgp,encoding='utf-8'))
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]); s=s.replace(a,b)
j=lambda x:json.dumps(x,ensure_ascii=False,separators=(',',':'))
# 1 cupom
rep('gmi:{code:"EDITAL10",pct:10,label:"no combo da GM de Imperatriz"},','gmi:{code:"EDITAL10",pct:10,label:"no combo da GM de Imperatriz"},bcb:{code:"EDITAL10",pct:10,label:"no combo do Banco Central"},')
# 2 listas
rep('const BND=[','const BCA='+j(C['auditor1']['bd'])+';\nconst BND=[')
# 3 produtos (area bancos: decisão pendente do Douglas/thread do site; trocar para outra área se preferir)
rep(' "bnb-analista-bancario":{',
 ' "bcb-auditor-supervisao":{area:"bancos",cup:"bcb",bcb:true,bd:BCA,cod:"Banco Central · Anki · edital publicado",titulo:"Banco Central: Auditor, Perfil 1 (Supervisão)",curto:"Combo Bacen Auditor",sub:"Edital 1/2026, banca FGV. As disciplinas do Perfil 1 (Supervisão do SFN e do SPB), em baralhos do Anki.",banca:["FGV","edital 1/2026"],valor:200,buy:"'+C['auditor1']['buy']+'"},\n'
 ' "bnb-analista-bancario":{')
# 4 página do produto (antes do ramo gmi)
ramo='''else if(p.bcb){const D=p.bd,m=Math.max(...D.map(x=>x[1])),soma=a=>fmt(a.reduce((t,x)=>t+x[1],0)),pt=n=>D.filter(x=>x[3]===n),nomes=n=>pt(n).map(x=>x[0]).join("; "),c=CUPONS_ATIVOS&&CUP[p.cup],reais=D.reduce((t,x)=>t+x[2],0);h+=`<div class="figs" style="margin:0 0 40px"><div><strong class="num">${soma(D)}</strong><span class="soft">cards</span></div><div><strong>${D.length}</strong><span class="soft">disciplinas</span></div><div><strong>FGV</strong><span class="soft">${p.banca[1]}</span></div></div>
 <div style="margin:0 0 34px;border:1.5px solid var(--line,#e5e5df);border-radius:14px;padding:16px 20px;background:#fff"><b>Edital já publicado.</b> O combo segue o programa do ${p.banca[1]} do Banco Central, Perfil 1 (Supervisão), com prova prevista para 11 de abril de 2027. As normas do Banco Central e do CMN estão conferidas até 28/12/2026; o edital avisa que mudanças de lei posteriores podem ser cobradas, e as que já têm data para valer trazem essa data no card.</div>
 <div style="margin:0 0 34px;border:1.5px solid var(--line,#e5e5df);border-radius:14px;padding:16px 20px;background:#fff"><b>Antes de comprar, três avisos.</b><ul style="margin:8px 0 0;padding-left:20px"><li>Vale só para o Perfil 1 (Supervisão). Não cobre os Perfis 2, 3 e 4 do edital.</li><li>As questões do conteúdo novo são autorais do Edital Mapeado e vêm marcadas como autorais. As questões de prova anterior trazem banca e órgão.</li><li>Ainda não está no arquivo, e entra depois como atualização gratuita: o Regimento Interno do CRSFN. Os Princípios da Basileia estão cobertos pelas normas do Banco Central, sem o texto integral, que o combo ainda não traz. Os crimes patrimoniais do Direito Penal já vêm atualizados pelas Leis 15.358 e 15.397/2026.</li></ul></div>
 <div class="two"><div><h2>O combo inteiro, em <span class="hl g">duas partes</span></h2><p class="soft" style="margin:0 0 14px">As disciplinas da prova objetiva, na ordem do edital, cada uma dividida pelos tópicos. Cards de teoria, de certo ou errado e de múltipla escolha, com a base legal ou normativa no verso.</p><ol class="disc">${D.map((d,i)=>`<li><span class="mono">${String(i+1).padStart(2,"0")}</span><span>${d[0]}</span><span class="n">${fmt(d[1])}</span><span class="bar"><i style="width:${(d[1]/m*100).toFixed(1)}%;--c:${cores[i%3]}"></i></span><small>cards · Parte ${d[3]}, ${d[3]===1?"liberada na compra":"liberada 8 dias depois"}</small></li>`).join("")}</ol>
 <p class="soft" style="margin-top:14px;font-size:15px">${reais>0?`Dos ${soma(D)} cards, ${fmt(reais)} são questões de provas anteriores, com banca e órgão de origem. O restante é nosso e vem marcado como autoral.`:`Nenhuma questão deste combo é de prova anterior: todas são nossas e vêm marcadas como autorais no próprio card.`} Material independente, sem vínculo com o Banco Central do Brasil nem com a FGV. Sem videoaulas.</p></div>
 <aside class="box"><div class="preco num">${brl(p.valor)}</div><p class="soft" style="margin:6px 0 16px">à vista ou parcelado no cartão (com juros) · garantia de 7 dias</p>${c?ticket(p)+`<p class="soft" style="margin:10px 0 14px;font-size:14px">Com o cupom: <b class="num" style="color:var(--ink)">${brl(comCupom(p))}</b>. O botão abaixo já leva o código para o checkout.</p>`:""}<ul><li>Dois arquivos do Anki (.apkg), com um subbaralho por disciplina, na ordem do edital</li><li>Parte 1, liberada na compra (${soma(pt(1))} cards): ${nomes(1)}</li><li>Parte 2, liberada 8 dias depois da compra (${soma(pt(2))} cards): ${nomes(2)}</li><li>Guia "Comece aqui" em PDF: instalar o Anki, importar e montar a rotina</li><li>Importa no Anki do computador, Android e iPhone</li></ul>${buy(p,c?"Comprar com "+c.pct+"% de desconto":"Comprar na Hotmart")}</aside></div>`}
 else if(p.gmi){'''
rep(' else if(p.gmi){',' '+ramo)
# 5 popup, barra, topo
rep('if(!p||!p.buy||!p.cup||p.edu||p.gmi)return;const c=CUP[p.cup];','if(!p||!p.buy||!p.cup||p.edu||p.gmi||p.bcb)return;const c=CUP[p.cup];')
rep('(pp.pcto||pp.pmpe||pp.banco||pp.edu||pp.gmi)?','(pp.pcto||pp.pmpe||pp.banco||pp.edu||pp.gmi||pp.bcb)?')
rep('${p.banco||p.gmi?"<br>Parte 1 na compra','${p.banco||p.gmi||p.bcb?"<br>Parte 1 na compra')
# 6 rastreio
code=lambda u:u.split('pay.hotmart.com/')[1].split('?')[0]
rep('B109246266F:["gm-imperatriz",97],','B109246266F:["gm-imperatriz",97],'+code(C['auditor1']['buy'])+':["bcb-auditor-supervisao",200],')
open(out,'w',encoding='utf-8').write(s); print('ok',out)
