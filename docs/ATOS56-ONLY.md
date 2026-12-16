# Atos 5 e 6 — integração separada

Fiz ajustes pessoais na versão portátil para jogar em nuvem. Para quem quiser apenas os atos 5 e 6, esta branch contém a integração de campanha, testes e o ajuste de ordenação das fases de build necessário para os novos níveis iniciais dos atos. Não contém minhas personalizações do Steam Link, HUD manual, perfil isolado, atualizador ou importação inicial da AnimePrincess.

Base: `a5f0ae6c2b310bcdb2f773fcfc67c2e05d1195d2` (v0.9.3). Integração dos PRs [#40](https://github.com/zahduk/guia-do-exilado/pull/40) e [#43](https://github.com/zahduk/guia-do-exilado/pull/43), de EdevandoAlves, com revisão adicional de objetivos e recompensas. Licença MIT preservada. Não é lançamento oficial.

## Como aproveitar somente os atos

Na mesma base, use o diff de `campaign/atos-5-6-only` contra a base acima. Em versões mais recentes, integre seletivamente o diff; não sobrescreva dados novos do upstream com arquivos antigos.

Arquivos de dados:
- `renderer/public/data/areas.json`
- `renderer/public/data/campaign-bonuses.json`
- `renderer/public/data/en/campaign-bonuses.json`
- `renderer/public/data/en/guide.json`
- `renderer/public/data/guide.json`
- `renderer/public/data/names-pt.json`

Compatibilidade e regressão:
- `renderer/src/web/builds/follow/follow-stage.ts`
- `scripts/test-follow.mjs`
- `scripts/test-guide-engine.mjs`
- `scripts/test-timer-flow.mjs`

Execute os testes e compile antes de distribuir. A integração contém 15 etapas no ato 5 e 11 no ato 6; não há mapas visuais desses atos na fonte. A versão experimental anterior passou nos testes automatizados, mas esta branch isolada ainda não foi testada no cliente real. A versão portátil personalizada fica em `experimental/atos-5-6` e não é necessária para aproveitar os atos.
