# DSPRO Security Skills

**Português** · [English](README.en.md)

Instruções abertas que ensinam um agente de programação (Claude Code, Codex, Cursor, Copilot, Gemini, OpenCode e outros) a rever a segurança de um projeto e a explicar o resultado em português simples.

| Skill | O que faz |
|---|---|
| [`qnrcs-review`](skills/qnrcs-review/SKILL.md) | Compara um projeto com as 43 medidas mínimas do nível Básico da nova lei portuguesa da cibersegurança e entrega um relatório com o que tratar primeiro |
| [`security-claims-check`](skills/security-claims-check/SKILL.md) | Procura prova de cada promessa de segurança e privacidade de um site e corrige as que ninguém consegue provar |

Veja um [relatório de exemplo](examples/relatorio-exemplo.md), feito sobre uma [loja fictícia](examples/loja-exemplo/).

## Instalar

Precisa do [Node.js](https://nodejs.org). O comando pergunta em que agentes quer instalar:

```bash
npx skills add DSPROPT/dspro-security-skills
```

Sem Node.js, copie a pasta da skill para a pasta de skills do seu agente. No Claude Code é `~/.claude/skills/`.

## Usar

Abra o projeto no agente e peça, por exemplo:

> Faz uma revisão QNRCS deste projeto.

> Verifica se as promessas de segurança deste site são verdadeiras.

A revisão QNRCS só lê o projeto. Mostra-lhe o que encontrou e não altera nada até escolher o que corrigir.

### Com relatórios de outras ferramentas

Se tiver um relatório do Bandit, Lynis, Vuls, testssl.sh, ZAP, Nmap ou Greenbone OpenVAS, guarde-o na pasta do projeto, fora do git. A revisão lê-o, confirma cada ponto e junta-o à medida certa. Veja [as oito ferramentas](skills/qnrcs-review/references/tools.md) e as regras de uso. As que analisam sistemas em funcionamento só podem ser usadas nos seus, ou com autorização escrita do dono.

Para uma procura mais funda de falhas no código, a revisão também lê o relatório do [security-audit](https://github.com/cloudflare/security-audit-skill), uma skill aberta da Cloudflare, e liga cada falha confirmada à medida da lei.

## O que não faz

- **Não certifica.** É uma análise indicativa, não uma auditoria nem um parecer jurídico. Quem decide se uma entidade está abrangida, e em que nível, é a autoridade competente.
- **Não vê tudo.** Grande parte das medidas é sobre pessoas, contratos e registos. Essas ficam "por avaliar", com a pergunta a fazer.
- **Pode errar.** É um agente de inteligência artificial a ler ficheiros. Confirme cada ponto antes de agir.
- **Só para projetos seus**, ou com autorização do dono.

O agente envia o que lê ao fornecedor do modelo de IA que usar. Confirme que pode fazê-lo antes de rever um projeto de um cliente. Guarde o relatório em privado: é uma lista de pontos fracos.

## A lei, em resumo

- [Decreto-Lei n.º 125/2025](https://diariodarepublica.pt/dr/detalhe/decreto-lei/125-2025-962603401): regime jurídico da cibersegurança, que aplica a diretiva NIS2 em Portugal.
- [Regulamento n.º 756/2026](https://diariodarepublica.pt/dr/detalhe/regulamento/756-2026-1134399056): define as medidas mínimas, exigidas a partir de junho de 2028 a quem está abrangido.

O texto das medidas vem do Anexo III do regulamento, copiado a 30 de dezembro de 2026. Os nomes simples de cada medida e a escolha das dez a tratar primeiro são da DSPRO. Em caso de diferença, vale o Diário da República.

## Quem fez

A [DSPRO](https://www.dss-pro.pt), no Funchal, Madeira. Sem ligação ao CNCS.

Não usa agentes de programação? Faça o [autodiagnóstico gratuito](https://www.dss-pro.pt/autodiagnostico-ciberseguranca) ou escreva para geral@dss-pro.pt.

Encontrou um erro? Abra um *issue*. Se for uma falha de segurança, escreva para o mesmo email.

## Licença

[MIT](LICENSE). O texto oficial do regulamento não está abrangido por ela: os textos de leis e regulamentos não têm proteção de direito de autor (artigos 3.º, n.º 1, alínea c), e 8.º do Código do Direito de Autor).
