# Medição semanal: do Instagram à venda (1 minuto de leitura)

## O funil (uma linha por etapa, sempre semana contra semana)
| Etapa | De onde vem o número | Base (30 dias até 08/12) |
|---|---|---|
| 1. Visualizações do perfil | Instagram (Windsor `instagram`, ou Insights) | 7.201 views |
| 2. Visitas ao perfil | idem | 269 |
| 3. Toques no link da bio | idem | 5 (1,9% das visitas) |
| 4. Visitas ao site | GA4 (evento `page_view`, relatório Aquisição, origem instagram) | a medir |
| 5. Cliques no checkout | GA4 evento `checkout_click` (parâmetros produto, posicao, cupom) | a medir |
| 6. Vendas | Hotmart, vendas por origem `src` (site_gm_*, site_aud_*, site_ana_*) | 1 no mês |

Taxas que importam: toque no link ÷ visitas ao perfil; clique no checkout ÷ visitas ao site; venda ÷ clique no checkout. A menor das três é o gargalo da semana.

## Regra de decisão (só uma ação por semana)
- Toque no link < 3% das visitas: arrumar bio e link, não o site.
- Checkout < 5% das visitas ao site: mexer no topo da página (hero) ou na oferta, um item por vez.
- Venda < 10% dos cliques no checkout: problema é checkout/preço/confiança; levar ao Douglas.
- Não anunciar enquanto o clique no checkout não passar de 5% com pelo menos 100 visitas ao site na semana.

## Eventos medidos no site
`ver_produto`, `checkout_click` (produto, posição: estante, pagina-produto, barra-fixa, cupom-popup, area-policial, area-fiscal), `cupom_no_checkout`, `cupom_copiado`, `cta_hero-gm`, `cta_hero-rfb`, `cta_hero-avulsas`, `porta_*`, `cta_nudge_combo`.
Todo link da Hotmart leva `src=site_<produto>_<posição>` e `sck=<utm_source>`.

## Para ligar
1. Douglas cria uma propriedade GA4 (grátis) e manda o ID `G-...`; cria o Pixel da Meta e manda o número. Colar em `GA4_ID` e `PIXEL_ID` (fim do index.src.html).
2. Conectar o GA4 ao Windsor (hoje só o Instagram está conectado) para o relatório sair sem abrir painel.
3. Trocar o link da bio para o site com `?utm_source=instagram&utm_medium=bio`. Decisão do Douglas (link novo).

## Relatório (modelo, 5 linhas)
Semana dd/mm a dd/mm: perfil X visitas (±%), link Y toques (Z%), site V visitas, checkout C cliques (C/V%), vendas N (N/C%). Gargalo: ___. Ação da semana: ___.
