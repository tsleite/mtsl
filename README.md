<p align="center">
  <a href="apresentacao/mtsl-0.29.0-apresentacao.pdf">
    <img src="apresentacao/mtsl-previa.jpg" alt="mtsl: tudo o que você administra, em uma janela. Clique para abrir a apresentação." width="440">
  </a>
</p>

<p align="center">
  <b>Terminal, área de trabalho remota, arquivos, banco de dados, APIs e as senhas da equipe.</b><br>
  30 dias com tudo liberado · Windows 10 e 11 · Sem conta, sem telemetria
</p>

<p align="center">
  <a href="https://github.com/tsleite/mtsl/releases/latest"><b>⬇ Baixar</b></a> &nbsp;·&nbsp;
  <a href="https://tsleite.github.io/mtsl/"><b>Site</b></a> &nbsp;·&nbsp;
  <a href="apresentacao/mtsl-0.29.0-apresentacao.pdf"><b>Apresentação (PDF)</b></a> &nbsp;·&nbsp;
  <a href="docs/"><b>Documentação</b></a>
</p>

<p align="center">
  <a href="apresentacao/mtsl-0.29.0-apresentacao.pdf">
    <img src="apresentacao/mtsl-apresentacao-carta.jpg" alt="Páginas da apresentação do mtsl: capa, tudo em um, senhas, equipe, auditoria e planos">
  </a>
  <br><sub>A apresentação completa, para ler no celular: <a href="apresentacao/mtsl-0.29.0-apresentacao.pdf">abrir o PDF</a></sub>
</p>

---

## Quantas janelas você abre para cuidar de um servidor?

- **Uma janela no lugar de seis programas.** SSH, RDP, SFTP, SQL, API e senhas em abas, lado a lado.
- **Ache qualquer servidor em segundos.** `Ctrl+Shift+K`, digite um pedaço do nome, Enter.
- **As senhas da equipe no mesmo lugar.** Cofres, código de 2 fatores e monitor de segurança, cifrados no seu computador.
- **Cada pessoa vê só o que você liberar.** Perfis, validade e chave por cofre. Sem servidor para manter.

## Novo na 0.29

<table>
<tr>
<td width="50%"><img src="imagens/gerenciador-de-senhas.jpg" alt="Gerenciador de senhas do mtsl com cofres, categorias e um login aberto com código de 2 fatores"></td>
<td width="50%"><img src="imagens/equipe-e-acessos.jpg" alt="Matriz Quem acessa o quê, com perfis nas colunas e cofres e pastas de sessões nas linhas"></td>
</tr>
<tr><td align="center"><sub><b>Senhas</b>: cofres, 2 fatores e cópia em um clique</sub></td><td align="center"><sub><b>Equipe</b>: quem edita, quem lê e quem não vê</sub></td></tr>
<tr>
<td><img src="imagens/busca-rapida-de-senhas.jpg" alt="Busca rápida de senhas aberta sobre a janela"></td>
<td><img src="imagens/auditoria.jpg" alt="Tela de auditoria com o selo Registro íntegro e a linha do tempo de eventos"></td>
</tr>
<tr><td align="center"><sub><b>Ctrl+Shift+Espaço</b>: a senha certa, de qualquer aba</sub></td><td align="center"><sub><b>Auditoria</b>: quem fez o quê, com integridade conferida</sub></td></tr>
</table>

## Em uma tabela

| | |
|---|---|
| 🖥️ **Terminal** | SSH, Telnet, Mosh, serial, PowerShell, WSL · até 9 terminais à vista · multi-exec · 149 comandos prontos |
| 🪟 **Área de trabalho** | RDP e VNC dentro da aba |
| 📁 **Arquivos** | SFTP ao lado do terminal, FTP/FTPS, S3 · editor de código |
| 🗄️ **Banco de dados** | IDE de SQL, plano de execução, painel para DBA · PostgreSQL, MySQL/MariaDB, SQLite (SQL Server e Oracle em validação) |
| 🔌 **APIs** | Coleções em cartões, ambientes, tempos por fase · importa cURL, Postman, Insomnia, OpenAPI |
| 🔑 **Senhas** | Cofres e subcofres, 2 fatores, monitor de segurança, busca rápida, lixeira com prazo, sincronização cifrada |
| 👥 **Equipe** | Perfis, matriz de permissões, validade por pessoa, chave por cofre (X25519 + AES-256-GCM), alterações assinadas (Ed25519) |
| 🔐 **Segurança** | Argon2id + AES-256-GCM · tranca sozinho · backup cifrado · auditoria encadeada · pacote fechado com verificação de integridade |
| 🧭 **Rede** | Túneis SSH, bastion, proxy, Wake-on-LAN |
| 📥 **Migração** | Traz sessões do MobaXterm, PuTTY, KiTTY, mRemoteNG, `~/.ssh/config` e CSV (sem senhas) |

## Veja

<p align="center">
  <img src="imagens/mtsl-demo.gif" alt="Demonstração animada do mtsl: a pergunta Quantas janelas você abre para cuidar de um servidor, seis programas riscados e a busca do mtsl abrindo multi-exec, senhas, equipe, banco de dados, APIs e auditoria na mesma janela" width="880">
</p>

<table>
<tr>
<td width="50%"><img src="imagens/terminal-e-sessoes.jpg" alt="Terminal com lista de sessões e monitor do servidor"></td>
<td width="50%"><img src="imagens/busca-unica.jpg" alt="Busca única por sessões, ações e comandos"></td>
</tr>
<tr><td align="center"><sub>Sessões organizadas e terminal</sub></td><td align="center"><sub>Busca única</sub></td></tr>
<tr>
<td><img src="imagens/ide-banco-de-dados.jpg" alt="IDE de banco de dados"></td>
<td><img src="imagens/cliente-de-api.jpg" alt="Cliente de API"></td>
</tr>
<tr><td align="center"><sub>IDE de banco de dados</sub></td><td align="center"><sub>Cliente de API</sub></td></tr>
</table>

<sub>Telas de demonstração, com dados fictícios. Mais em [imagens](imagens/).</sub>

## Teste tudo por 30 dias

| Modo | Quando vale | O que libera |
|---|---|---|
| **Avaliação** | 30 dias a partir do primeiro uso, uma vez por computador | Tudo, sem cadastro e sem cartão |
| **Modo gratuito** | Depois da avaliação, sem prazo | Até 15 sessões de um único tipo (só SSH ou só RDP, por exemplo), cofre e senha mestra, ver, copiar e exportar o que você já guardou, backup e restauração |
| **Versão completa** | Com chave de licença | Todos os tipos de sessão sem limite, senhas, equipe, APIs, bancos de dados, túneis, RDP/VNC e backup automático na nuvem |

Para a versão completa: em **Ajuda → Licença**, copie o código do computador e envie para contato.tsl@pm.me. A chave é colada no mesmo lugar e conferida no próprio computador, sem internet. Em qualquer modo, o que você guardou continua seu.

## Comece em 3 passos

1. Baixe o **instalador** ou o **portátil** em [Releases](https://github.com/tsleite/mtsl/releases/latest).
2. Confira o arquivo: `Get-FileHash .\mtsl-0.29.0-instalador.exe` no PowerShell deve bater com o SHA-256 da Release.
3. Abra. O assistente traz as sessões que você já tem em outros programas.

> O instalador ainda não tem assinatura digital: o Windows pode avisar na primeira vez ("Mais informações" → "Executar assim mesmo"). Os testes automatizados rodam em Linux; a execução no Windows está em validação. Encontrou um problema? Abra uma [issue](https://github.com/tsleite/mtsl/issues).

## Ajude a evoluir

O mtsl melhora com quem usa. Três jeitos de contribuir, nenhum exige programar:

- **Teste e conte o que falta.** O que impede o mtsl de substituir o que você usa hoje? [Sugira um recurso](https://github.com/tsleite/mtsl/issues/new?template=ideia.md).
- **Achou um problema?** [Relate em uma issue](https://github.com/tsleite/mtsl/issues/new?template=problema.md), com a versão e o passo a passo. Falha de segurança vai por e-mail: veja [SECURITY.md](SECURITY.md).
- **Indique.** Mostre a um colega que vive alternando entre janelas: [tsleite.github.io/mtsl](https://tsleite.github.io/mtsl/).

## Privacidade

Nada sai do seu computador além das conexões que você faz. A licença é conferida no próprio computador. O site não usa cookies nem rastreadores. Detalhes e LGPD em [PRIVACIDADE.md](PRIVACIDADE.md). Falhas de segurança: [SECURITY.md](SECURITY.md).

## Documentação

[Visão técnica](docs/README.md) · [Manual](docs/MANUAL.md) · [Novidades](docs/HISTORICO.md)

---

<sub>Programa proprietário: a [licença](LICENSE) traz a avaliação de 30 dias, o modo gratuito e a versão completa, e não permite copiar, modificar nem redistribuir o programa. Projeto independente; nomes de outros programas aparecem só para indicar compatibilidade e pertencem aos donos. Criado por **Tiago Silva Leite** · contato.tsl@pm.me</sub>
