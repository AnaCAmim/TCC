# Relatórios do Lighthouse

Lighthouse 12.6.0, Chrome sem janela, página inicial (`index.html`) servida localmente, primeira visita (com a tela "Sobre o painel" aberta).

| Relatório | Data | Servidor | Desempenho | Acessibilidade | Boas práticas | SEO |
|---|---|---|---|---|---|---|
| [`lighthouse_celular.report.html`](lighthouse_celular.report.html) | 15/12/2026 | com compressão gzip (como o GitHub Pages) | 96 | 100 | 100 | 100 |
| [`lighthouse_computador.report.html`](lighthouse_computador.report.html) (perfil desktop) | 15/12/2026 | com compressão gzip | 100 | 100 | 100 | 100 |
| [`lighthouse_celular_sem_compressao.report.html`](lighthouse_celular_sem_compressao.report.html) | 18/11/2026 | `python -m http.server` (sem compressão) | 85 | 100 | 100 | 100 |

Histórico do celular, com compressão:
- 18/11/2026, depois do acabamento da interface: Desempenho 99, Acessibilidade 100.
- 20/11/2026, fontes IBM Plex: 96 sem pré-carregamento das fontes; 99 em duas rodadas com o pré-carregamento (feito só quando o painel é servido por http, porque o navegador o bloqueia na abertura por duplo clique).
- 20/11/2026, melhorias cartográficas: 95 na primeira versão, porque o mapa era desenhado e logo reenquadrado na abertura. Com a vista calculada antes de desenhar as camadas, e os contornos e rótulos adiados para depois do primeiro desenho: 97 e 98.
- 20/11/2026, escalas de cor e legenda: 93, 97, 98 e 97 em quatro rodadas (mediana 97,5).
- 22/11/2026, layout do mapa (legenda compacta, fundo claro no tema escuro, enquadramento pelo contorno do estado): 98, 97 e 96 em três rodadas (mediana 97). Computador: 100.
- 15/12/2026, gráficos por ano e tendência: 95, 96, 96, 95 e 97 em cinco rodadas (mediana 96), alternadas com a versão anterior na mesma máquina, que deu 96, 97, 95, 97 e 97 (mediana 97). Três rodadas feitas antes dessas deram 90, 96 e 92. Relatório guardado: 96. Computador: 100. Acessibilidade 100 em todas as rodadas, e também na ficha de Sumé (celular e computador), na Análise e em Como calcular.

O Lighthouse simula um celular com processador e rede lentos, e o resultado varia de uma rodada para outra (de 90 a 98 nas rodadas acima).

Sem compressão, o celular simulado recebe o `dados.json` e o Leaflet no tamanho original, e o desempenho cai para 85. Por isso o painel deve ser publicado num servidor que comprima os arquivos, como o GitHub Pages.

Antes do acabamento de 18/11/2026 (servidor sem compressão), o resultado era Desempenho 75, Acessibilidade 100, Boas práticas 100 e SEO 89. As mudanças estão em [`docs/websig_usabilidade.md`](../websig_usabilidade.md).
