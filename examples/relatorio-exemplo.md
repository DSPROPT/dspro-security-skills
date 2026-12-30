# Análise de cibersegurança: Loja Exemplo

> Relatório de exemplo sobre um [projeto fictício](loja-exemplo/), com falhas postas de propósito. Mostra o formato do resultado; não mede a capacidade de encontrar falhas num projeto real.

## Resumo

Foram lidos todos os ficheiros do projeto: código, configuração do servidor web, serviços e script de cópias. **Não** foram analisados servidores em funcionamento, computadores da equipa, contratos nem políticas. Nenhum sistema foi testado.

| Cumprida | Em parte | Em falta | Por avaliar | Não aplicável |
|---|---|---|---|---|
| 0 | 8 | 2 | 33 | 0 |

"Por avaliar" não quer dizer que falte. Quer dizer que os ficheiros não chegam para responder, e que é preciso falar com a empresa.

## Tratar primeiro

1. **Qualquer pessoa pode descarregar a lista de clientes.** O endereço que exporta nomes, emails, telefones e moradas não pede para entrar.
   *Onde:* `src/server.js:28`. *Como corrigir:* exigir `requireAdmin`, como nas outras rotas de gestão, com um teste que falhe sem essa proteção. (PR.GA-5)
2. **Um desconhecido pode fazer-se passar por administrador.** Se `JWT_SECRET` não estiver definida, a aplicação usa uma chave escrita no código, e o `docker-compose.yml` não a define.
   *Onde:* `src/auth.js:2`. *Como corrigir:* gerar uma chave nova, guardá-la fora do código e recusar arrancar sem ela. Todas as sessões abertas terminam. (PR.GA-1)
3. **A base de dados pode ficar acessível a partir da internet**, com uma palavra-passe de exemplo. Depende da firewall, que os ficheiros não mostram.
   *Onde:* `docker-compose.yml:12` e `:15`. *Como corrigir:* retirar a porta publicada e trocar a palavra-passe. (PR.RI-1)
4. **Um cliente pode ver encomendas de outros** mudando o número no endereço.
   *Onde:* `src/server.js:18-21`. *Como corrigir:* procurar a encomenda pelo número e pelo dono da sessão. (PR.GA-5)
5. **As palavras-passe dos clientes ficam escritas no registo**, legíveis por quem o abrir.
   *Onde:* `src/server.js:12`. *Como corrigir:* retirar a palavra-passe do registo, apagar os registos antigos e pedir palavras-passe novas. (PR.GA-1)
6. **A conta de gestão depende só de uma palavra-passe**, e não há limite de tentativas no código.
   *Onde:* `src/server.js:10-16`. *Como corrigir:* verificação em dois passos para administradores e limite de tentativas. (PR.GA-3)
7. **O servidor e a base de dados usam versões sem correções de segurança.** O Node.js 16 terminou em setembro de 2023 e o PostgreSQL 11 em novembro de 2023.
   *Onde:* `docker-compose.yml:3` e `:11`. *Como corrigir:* passar para versões com suporte, testando antes com uma cópia dos dados. (ID.GA-7)
8. **As moradas dos clientes seguem para a transportadora sem confirmar quem recebe.**
   *Onde:* `src/transportadora.js:3`. *Como corrigir:* retirar `rejectUnauthorized: false`. (PR.SD-2)
9. **Se o servidor se perder, as cópias perdem-se com ele.**
   *Onde:* `scripts/backup.sh:3`. *Como corrigir:* enviar uma cópia para outro sistema e testar a reposição. (PR.SD-5)

## As 43 medidas

| Código | Medida | Estado | Prova ou motivo |
|---|---|---|---|
| GR.CO-3 | Obrigações legais e contratuais identificadas | Por avaliar | Os ficheiros não respondem. |
| GR.CO-4 | Serviços de que os clientes dependem | Por avaliar | Os ficheiros não respondem. |
| GR.CO-5 | O que é preciso para manter esses serviços | Por avaliar | Os ficheiros não respondem. |
| GR.CO-6 | Serviços externos de que a empresa depende | Por avaliar | Os ficheiros não respondem. |
| GR.GR-2 | Processo de gestão dos riscos | Por avaliar | Os ficheiros não respondem. |
| GR.FR-1 | Recursos e plano de melhoria aprovados pela gestão | Por avaliar | Os ficheiros não respondem. |
| GR.FR-4 | Regras de uso dos equipamentos e contas | Por avaliar | Os ficheiros não respondem. |
| GR.PP-1 | Política de cibersegurança | Por avaliar | Os ficheiros não respondem. |
| GR.PP-2 | Plano de resposta a incidentes | Por avaliar | Os ficheiros não respondem. |
| GR.CA-7 | Avaliação anual dos fornecedores | Por avaliar | Os ficheiros não respondem. |
| ID.GA-1 | Lista de equipamentos | Por avaliar | Os ficheiros não respondem. |
| ID.GA-2 | Lista de programas e aplicações | Em parte | As dependências estão em `package.json`, sem ficheiro de versões exatas e sem inventário do resto. |
| ID.GA-4 | Lista de serviços de fornecedores | Por avaliar | O código mostra uma transportadora e um VPS; falta a lista mantida pela empresa. |
| ID.GA-5 | O que é mais crítico está assinalado | Por avaliar | Os ficheiros não respondem. |
| ID.GA-7 | Atualizações e manutenção | Em falta | Node.js 16 (`docker-compose.yml:3`) e PostgreSQL 11 (`docker-compose.yml:11`) deixaram de ter correções de segurança em 2023. |
| ID.AR-1 | Vulnerabilidades identificadas | Por avaliar | Os ficheiros não respondem. |
| ID.AR-4 | Probabilidade e impacto das ameaças | Por avaliar | Os ficheiros não respondem. |
| ID.AR-5 | Avaliação dos riscos | Por avaliar | Os ficheiros não respondem. |
| ID.AR-6 | Proteções para os riscos encontrados | Por avaliar | Os ficheiros não respondem. |
| ID.AR-7 | Tratamento das vulnerabilidades conhecidas | Por avaliar | Os ficheiros não respondem. |
| ID.MC-3 | Lições aprendidas depois de um incidente | Por avaliar | Os ficheiros não respondem. |
| PR.GA-1 | Contas e palavras-passe geridas | Em parte | Palavras-passe guardadas com bcrypt (`src/server.js:14`), mas escritas no registo (`src/server.js:12`) e com uma chave de sessão conhecida (`src/auth.js:2`). Nenhuma política entregue. |
| PR.GA-3 | Verificação em dois passos | Em falta | A conta de gestão entra só com email e palavra-passe (`src/server.js:10-16`). |
| PR.GA-5 | Cada pessoa só tem os acessos de que precisa | Em parte | Duas rotas de gestão exigem perfil de administrador (`src/server.js:23` e `:33`); a exportação de clientes não (`src/server.js:28`). As encomendas não verificam o dono (`src/server.js:18-21`). |
| PR.GA-6 | Zonas de acesso restrito | Por avaliar | Os ficheiros não respondem. |
| PR.GA-7 | Acessos remotos controlados | Por avaliar | Os ficheiros não mostram como se entra no servidor. |
| PR.FC-1 | Sensibilização da equipa | Por avaliar | Os ficheiros não respondem. |
| PR.FC-2 | Formação da gestão | Por avaliar | Os ficheiros não respondem. |
| PR.SD-2 | Dados sensíveis cifrados | Em parte | O site usa TLS 1.2 ou superior (`nginx.conf:12`); o envio de moradas à transportadora não confirma o certificado (`src/transportadora.js:3`). |
| PR.SD-5 | Cópias de segurança | Em parte | Há um script diário (`scripts/backup.sh:3`), mas a cópia fica no mesmo servidor. Sem prova de que corre. |
| PR.SP-1 | Configuração base dos sistemas | Em parte | Servidor web e serviços descritos em ficheiros (`nginx.conf`, `docker-compose.yml`), com palavra-passe de exemplo na base de dados. |
| PR.SP-2 | Registos de atividade guardados e revistos | Em parte | Só as tentativas de entrada são registadas (`src/server.js:12`), e com a palavra-passe. Sem prazo nem revisão. |
| PR.SP-3 | Programas não autorizados bloqueados | Por avaliar | Os ficheiros não respondem. |
| PR.RI-1 | Firewall, redes separadas e Wi-Fi seguro | Em parte | A aplicação só aceita ligações do próprio servidor (`docker-compose.yml:7`); a base de dados é publicada em todas as interfaces (`docker-compose.yml:12`). Firewall por confirmar. |
| DE.MC-1 | Tráfego da rede vigiado | Por avaliar | Os ficheiros não respondem. |
| DE.MC-4 | Proteção em cada computador | Por avaliar | Os ficheiros não respondem. |
| DE.MC-5 | Aplicações aprovadas e equipamentos pessoais | Por avaliar | Os ficheiros não respondem. |
| DE.AE-2 | Eventos de segurança recolhidos | Por avaliar | Os ficheiros não mostram para onde vão os registos nem quanto tempo ficam. |
| DE.AE-6 | Critérios para declarar um incidente | Por avaliar | Os ficheiros não respondem. |
| RS.GI-1 | Quem faz o quê num incidente | Por avaliar | Os ficheiros não respondem. |
| RS.NC-1 | Comunicação de incidentes | Por avaliar | Os ficheiros não respondem. |
| RC.PR-1 | Procedimentos de recuperação | Por avaliar | Os ficheiros não respondem. |
| RC.PR-3 | Cópias verificadas antes de repor | Por avaliar | O README diz que as cópias são testadas, mas não há registo de um teste. |

## Perguntas ao cliente

- **PR.SD-5, RC.PR-3:** quando foi a última vez que repuseram uma cópia, e quem o registou?
- **PR.RI-1:** há uma firewall à frente do servidor? Que portas deixa passar?
- **PR.GA-7:** quem entra no servidor à distância, e como?
- **GR.PP-2, RS.GI-1:** se a loja parar hoje, quem decide o quê? Está escrito?
- **DE.AE-2:** onde ficam os registos e durante quanto tempo?
- **PR.FC-1:** quando foi a última sessão da equipa sobre emails falsos?
- **DE.MC-4:** que proteção têm os computadores da empresa?
- **ID.GA-4:** que serviços de fornecedores usam, além da transportadora e do servidor?

## Nota

Análise indicativa face ao nível Básico (Anexo III do Regulamento n.º 756/2026). Não é uma certificação, uma auditoria nem um parecer jurídico. Sem ligação ao CNCS.

Fontes das datas: [Node.js 16](https://nodejs.org/en/blog/announcements/nodejs16-eol), [PostgreSQL 11](https://www.postgresql.org/support/versioning/).
