# Atos 5 e 6 — versão experimental

Base oficial: a5f0ae6c2b310bcdb2f773fcfc67c2e05d1195d2 (v0.9.3). Integração dos PRs [40](https://github.com/zahduk/guia-do-exilado/pull/40) (17a19105afbcd04a5c0042066f9fd935f8183d7a) e [43](https://github.com/zahduk/guia-do-exilado/pull/43) (c2a124e36acd56643bbb4f0827d94c5af6fd8589), de EdevandoAlves. Licença MIT original preservada.

Validação estrutural: 108 passos únicos, 101 áreas únicas, 30 bônus e traduções EN correspondentes, referências de áreas resolvidas. Rota 4→5→6→fim. Testes de regressão adicionados, ainda não executados nesta integração. A CI original permanece; a nova workflow produz um portátil após os testes. Não é lançamento oficial, nem teste dentro do jogo.

## Auditoria de conteúdo (16/12/2026)

- PoE2DB: https://poe2db.tw/pt/Quest — os seis bônus dos novos atos convergem com os PRs. Os livros são pontos do conjunto de armas, não pontos extras genéricos.
- https://poe2db.tw/Dear_Veronica — recolher Veronica e retornar à cidade é necessário; detalhe agora explícito.
- https://poe2db.tw/pt/The_Edge_of_Oblivion e https://poe2db.tw/pt/Corrupted_Expanse — sequência e nomes PT-BR do Ato 6. O Encapuzado, três sonhos, Oriana, Domínio, Nexus, Doryani e Refúgio.
- https://pathofexile.gg/path-of-exile-2-act-5-walkthrough/ e https://pathofexile.gg/path-of-exile-2-act-6-walkthrough/ — rota e recompensas corroboradas; estratégias de chefes são orientações provisórias.
- https://www.reddit.com/r/PathOfExile2/comments/1yk7uxp/removal_of_permanent_bonuses_from_interludes/ — relatos corroboram Vida e Espírito no Ato 5, mas não são tratados como prova.
- Den of Pleasure continua em inglês: tradução oficial não confirmada. Outros nomes de chefes/itens podem aparecer em inglês. Algumas áreas adicionais de conteúdo opcional não estão indexadas.
- Os três sonhos aceitam ordem livre no jogo, mas o rastreador linear foi preparado para Asala→Doryani→Tavakai; outras ordens podem exigir seleção manual. O recebimento do último livro deve ser confirmado pelo jogador: o motor conclui ao chegar à cidade, não ao usar o livro.

## Uso

O executável portátil experimental usa pasta de configuração separada em %APPDATA%\Guia-do-Exilado-Atos56-Experimental. Não substitua a versão oficial. O primeiro uso requer configurar o log e selecionar o ato/etapa atual. Baixe o artefato da workflow Build experimental Atos 5-6 apenas depois de passar. Atualizações oficiais podem ser oferecidas pelo atualizador original; não instale por cima da experimental. O instalador não é necessário.
