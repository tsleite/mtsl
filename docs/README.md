<p><img src="../imagens/mtsl-logotipo.png" alt="mtsl" width="260"></p>

# mtsl: visão técnica

> O código-fonte do mtsl não é público. As seções de compilação e testes descrevem como o projeto é construído e verificado.

Um aplicativo só para administrar servidores no Windows: terminal (SSH, Telnet, serial, shell local), área de trabalho remota (RDP, VNC), arquivos (SFTP, FTP, S3), IDE de banco de dados, editor de código, cliente de API, túneis, gerenciador de senhas e organização com perfis de acesso para a equipe.

O mtsl é um programa próprio. Ele se inspira no jeito de trabalhar do MobaXterm, mas não usa código, arquivos nem imagens dele: foi escrito do zero sobre componentes abertos.

| | |
|---|---|
| Versão | 0.29.0 |
| Autor | Tiago Silva Leite (`contato.tsl@pm.me`) |
| Plataforma | Windows 10 e 11, 64 bits |
| Linguagem | JavaScript (Node.js dentro do Electron), HTML e CSS |
| Licença | Comercial, com avaliação de 30 dias e modo gratuito (proprietária; arquivo `LICENSE`) |
| Criado em | 27 de novembro de 2026 |

## Sumário

1. [O que ele faz](#1-o-que-ele-faz)
2. [Linguagem e tecnologias](#2-linguagem-e-tecnologias)
3. [Arquitetura](#3-arquitetura)
4. [Estrutura de pastas](#4-estrutura-de-pastas)
5. [Como ele se conecta](#5-como-ele-se-conecta)
6. [O que ele coleta dos servidores](#6-o-que-ele-coleta-dos-servidores)
7. [Onde os dados ficam](#7-onde-os-dados-ficam)
8. [Como a busca funciona](#8-como-a-busca-funciona)
9. [Segurança](#9-segurança)
10. [Instalar e usar](#10-instalar-e-usar)
11. [Compilar a partir do código](#11-compilar-a-partir-do-código)
12. [Testes](#12-testes)
13. [Limites conhecidos](#13-limites-conhecidos)
14. [Outros documentos](#14-outros-documentos)
15. [Licença e componentes de terceiros](#15-licença-e-componentes-de-terceiros)

## 1. O que ele faz

| Área | Recursos |
|---|---|
| Terminal | SSH, Telnet, Rsh, Mosh, serial, PowerShell, Prompt de Comando, WSL e Git Bash em abas; tela dividida em 2, 4, 6 ou 9; multi-exec (digitar em todas as abas); macros; biblioteca de comandos; gravação da sessão em arquivo; busca no terminal |
| Área de trabalho remota | RDP e VNC dentro da aba; XDMCP e X11 com o servidor X que você já usa |
| Arquivos | SFTP ao lado do terminal (acompanha a pasta atual), FTP/FTPS, S3 e pastas locais; arrastar e soltar; editor de código para arquivos locais e do servidor |
| Banco de dados | IDE de SQL: scripts em abas, autocompletar com tabelas e colunas, plano de execução, transação manual, cancelar consulta, grade com filtro e exportação, painel para DBA |
| APIs | Cliente HTTP com coleções, ambientes e variáveis, autenticação, verificações, execução de pasta e importação de cURL, Postman, Insomnia e OpenAPI |
| Rede | Túneis SSH (local, remoto e SOCKS), salto por bastion, proxy por sessão, Wake-on-LAN, teste de portas, diagnóstico de conexão |
| Organização | Pastas, cores, favoritos, ícones por sistema, busca única (Ctrl+Shift+K), 17 temas, importação de MobaXterm, PuTTY, KiTTY, mRemoteNG, `~/.ssh/config` e CSV |
| Senhas | Gerenciador de senhas (Ctrl+Shift+S): cofres e subcofres em até 4 níveis, logins, notas, cartões e identidades, código de 2 fatores, categorias, lixeira com prazo, monitor de segurança, busca rápida (Ctrl+Shift+Espaço), importação de CSV do navegador e do Bitwarden, sincronização cifrada |
| Equipe | Organização e acessos: identidade por pessoa, perfis, matriz de permissões (edição, leitura ou nada) para cofres, pastas de sessões e coleções de API, validade por pessoa e bloqueio de recursos por perfil |
| Segurança | Cofre cifrado com senha mestra, tranca automática, backup cifrado (arquivo, pasta de nuvem ou conta Google Drive/OneDrive), auditoria encadeada com tela própria |
| Idiomas | Português do Brasil no programa inteiro; menus, barras e a tela de Senhas também em inglês, espanhol, francês, alemão e italiano |

## 2. Linguagem e tecnologias

O mtsl é escrito em **JavaScript**. Não há TypeScript, nem framework de interface (React, Vue etc.), nem etapa de compilação durante o desenvolvimento: o que está em `src/` é o que roda com `npm start`. No pacote distribuído, esse código vai juntado e ofuscado (seção 9).

| Camada | Tecnologia | Para quê |
|---|---|---|
| Plataforma | Electron 45 (Chromium + Node.js 24) | Janela, processo principal e empacotamento para Windows |
| Processo principal | JavaScript, módulos CommonJS do Node.js | Conexões de rede, cofre, arquivos, banco de dados |
| Interface | HTML, CSS e JavaScript sem framework (DOM direto) | Abas, painéis, janelas, menus |
| Terminal | xterm.js (com WebGL, busca e links) | Desenhar o terminal na aba |
| Editor | CodeMirror 6, empacotado com esbuild em um arquivo | Editor de código, IDE de SQL, corpo e resposta de API |
| WebAssembly | IronRDP (RDP), hash-wasm (Argon2id), sql.js (SQLite) | Código de terceiros compilado, rodando dentro do app |
| Windows | PowerShell (WinRT) | Só para o Windows Hello |
| Instalador | NSIS | Instalador de um clique e portátil em arquivo único |

Bibliotecas por função:

| Função | Biblioteca |
|---|---|
| SSH, SFTP e túneis | `ssh2` |
| Shell local (PowerShell, WSL…) | `node-pty` (opcional: sem ela, o resto funciona) |
| RDP na aba | `@devolutions/iron-remote-desktop` (IronRDP) e `ws` |
| VNC na aba | `@novnc/novnc` |
| FTP e FTPS | `basic-ftp` |
| Porta serial | `serialport` |
| PostgreSQL | `pg` e `pg-cursor` |
| MySQL e MariaDB | `mysql2` |
| SQLite | `sql.js` |
| SQL Server | `tedious` |
| Oracle | `oracledb` |
| Argon2id | `hash-wasm` |
| YAML (importar OpenAPI e Insomnia) | `yaml` |
| Formatar SQL | `sql-formatter` |

Feitos no próprio mtsl, sem biblioteca externa: cliente Telnet (RFC 854), servidor SOCKS5 do túnel dinâmico (RFC 1928), assinatura AWS Signature V4 do S3, encaminhamento X11, cliente HTTP do cliente de API, cofre e formato de backup.

## 3. Arquitetura

São dois processos, com uma ponte estreita entre eles.

```
┌───────────────────────── Interface (renderer) ─────────────────────────┐
│ HTML + CSS + JS, isolada: sem Node.js, sem acesso a disco ou à rede      │
│ app.js · kinds.js · ide.js · apiui.js · menus.js · security.js …         │
└──────────────┬───────────────────────────────────────▲──────────────────┘
               │ api('método', …)                       │ eventos
               │ (um canal: mtsl:call)                  │ (term:data, sessions, vault…)
┌──────────────▼──── preload.js (ponte) ────────────────┴──────────────────┐
│ expõe só: call(), on() com lista fechada de eventos, pathForFile()       │
└──────────────┬───────────────────────────────────────▲──────────────────┘
┌──────────────▼──────────── Processo principal ────────┴──────────────────┐
│ main.js: tabela de métodos; confere que o pedido veio da janela do app   │
│ ssh.js · telnet.js · rdpgw.js · ftp.js · s3.js · db.js · apiclient.js    │
│ vault.js · store.js · backup.js · tunnels.js · netx.js …                 │
└──────────────┬───────────────────────────────────────────────────────────┘
               ▼
        servidores, bancos, APIs, arquivo de dados, cofre
```

- **A interface não fala com a rede nem com o disco.** Tudo passa por `api('nome.do.método', …)`, que chega ao `main.js`. Lá existe uma tabela única de métodos (`sessions.save`, `term.open`, `db.execute`, `api.send`…) e cada chamada só é aceita se vier do quadro principal da janela do aplicativo.
- **O processo principal avisa a interface por eventos** de uma lista fechada: dados do terminal, estado dos túneis, lista de sessões, estado do cofre e outros.
- **Senhas não voltam para a interface.** A tela sabe que existe uma senha guardada, mas não recebe o valor. As exceções são o VNC e o RDP na aba: neles a autenticação é feita pelo cliente que roda na aba, e a senha do cofre é entregue a ela no momento da conexão.
- **Os módulos de conexão não dependem do Electron** (`ssh.js`, `netx.js`, `apiclient.js`, `db.js`…), por isso são testados sozinhos, contra servidores locais.

## 4. Estrutura de pastas

```
mtsl/
├─ package.json            dependências, versão e comandos (start, test, dist:win)
├─ README.md               este arquivo
├─ LICENSE                 licença de uso (proprietária)
├─ docs/
│  ├─ MANUAL.md            uso detalhado: opções por tipo de sessão, atalhos, X11
│  └─ HISTORICO.md         novidades da versão atual
├─ assets/                 ícone, logo e arte do instalador
├─ scripts/
│  ├─ pack.js              empacota o app e gera o instalador e o portátil
│  ├─ proteger.js          junta e ofusca o código próprio antes de empacotar
│  ├─ test.js              roda os testes no Node.js do próprio Electron
│  ├─ build-editor.js      junta o CodeMirror em src/renderer/vendor/editor.js
│  └─ *.nsi                roteiros do NSIS
├─ src/
│  ├─ main/                PROCESSO PRINCIPAL
│  │  ├─ main.js           janela, tabela de métodos (IPC), auditoria, ciclo de vida
│  │  ├─ preload.js        ponte entre a interface e o processo principal
│  │  ├─ store.js          arquivo de dados (sessões, macros, túneis, preferências)
│  │  ├─ vault.js, kdf.js  cofre: Argon2id e AES-256-GCM
│  │  ├─ hello.js          Windows Hello
│  │  ├─ ssh.js            SSH, SFTP, salto por bastion, transferências
│  │  ├─ tunnels.js, socks.js   túneis local, remoto e dinâmico (SOCKS5)
│  │  ├─ telnet.js, serial.js, localpty.js   Telnet, porta serial, shell local
│  │  ├─ rdpgw.js          ponte local do RDP na aba
│  │  ├─ ftp.js, s3.js     FTP/FTPS e S3
│  │  ├─ db.js             bancos de dados (5 motores)
│  │  ├─ apiclient.js      cliente de API: envio HTTP, cookies, verificações, cURL
│  │  ├─ apiimport.js      importar Postman, Insomnia e OpenAPI; exportar Postman
│  │  ├─ apistore.js       coleções, ambientes e segredos do cliente de API
│  │  ├─ netx.js           rede comum: proxy, Wake-on-LAN, diagnóstico
│  │  ├─ knownhosts.js     chaves de servidor conhecidas
│  │  ├─ hoststats.js      leitura de CPU, memória, rede e discos do servidor
│  │  ├─ x11.js            encaminhamento X11
│  │  ├─ backup.js, cloud.js, cloudapi.js   backup em arquivo, em pasta e na conta
│  │  ├─ moba.js, importers.js   importação de MobaXterm, PuTTY, KiTTY, mRemoteNG
│  │  └─ tools.js, kinds.js, about.js, remover.js   chaves SSH, portas, sobre, remoção
│  ├─ renderer/            INTERFACE
│  │  ├─ index.html        página única; política de conteúdo (CSP)
│  │  ├─ styles.css        temas (variáveis) e componentes
│  │  ├─ app.js            estado, abas, lista de sessões, busca, preferências
│  │  ├─ kinds.js          janela Nova sessão e formulários por tipo
│  │  ├─ ide.js            editor de código e IDE de banco
│  │  ├─ apiui.js          cliente de API
│  │  ├─ menus.js, toolbar.js   menu do programa e barra de ferramentas
│  │  ├─ security.js       Windows Hello, gerador de senhas, backup na conta
│  │  ├─ library.js, maint.js   biblioteca de comandos; sobre, backup, remoção
│  │  ├─ icons.js          ícones de traço (desenhados para o projeto)
│  │  ├─ fonts/            Archivo, Iosevka, JetBrains Mono, DejaVu Sans Mono
│  │  └─ vendor/editor.js  CodeMirror empacotado
│  └─ shared/sqlsplit.js   divide um script SQL em comandos (usado nos dois lados)
└─ test/
   ├─ *.test.js            testes do núcleo (node:test)
   └─ ui/                  testes pela janela de verdade (Playwright)
```

## 5. Como ele se conecta

Todo tipo de sessão passa pela mesma camada de rede (`netx.js`), que sabe abrir a conexão de quatro jeitos: **direto**, por **proxy SOCKS5**, por **proxy HTTP** (CONNECT) ou por **salto SSH** (o mtsl abre um canal por dentro de outra sessão SSH guardada, o "bastion").

| Tipo | Como funciona | Biblioteca | Passa por |
|---|---|---|---|
| SSH | Sessão SSH-2 com terminal; senha, chave ou agente | `ssh2` | direto, proxy, salto |
| SFTP | Canal SFTP na mesma conexão SSH da aba, ou sessão só de arquivos | `ssh2` | direto, proxy, salto |
| Telnet | Cliente próprio: negocia eco, tipo de terminal e tamanho da janela | (do mtsl) | direto, proxy |
| RDP na aba | O cliente RDP (IronRDP, WebAssembly) roda na aba e fala por WebSocket com uma ponte local em `127.0.0.1`; a ponte abre o TCP, faz o TLS com o servidor e repassa bytes. Usuário, senha e NLA ficam com o cliente na aba | IronRDP, `ws` | direto, proxy, salto |
| RDP externo | Abre o cliente do Windows (`mstsc`) com um arquivo `.rdp` gerado | — | o que o `mstsc` usar |
| VNC | noVNC na aba; o processo principal abre o TCP e repassa os bytes | `@novnc/novnc` | direto, proxy, salto |
| FTP e FTPS | Uma conexão de controle por aba, pedidos em fila | `basic-ftp` | direto |
| S3 | HTTPS direto com o serviço, cada pedido assinado com AWS Signature V4 | (do mtsl) | direto |
| Serial | Porta COM (console de switch, roteador, placa) | `serialport` | — |
| Shell local | PowerShell, Prompt de Comando, WSL, Git Bash | `node-pty` | — |
| Mosh | Roda o cliente Mosh instalado no computador, numa aba de shell | cliente externo | o que o Mosh usar |
| XDMCP e X11 | Liga os aplicativos gráficos remotos ao servidor X instalado (VcXsrv, Xming, X410). No X11, o servidor remoto recebe um cookie falso por conexão, trocado pelo verdadeiro só na entrega | servidor X externo | pela sessão SSH |
| Banco de dados | Conexão direta ao banco; uma conexão para metadados e outra para o trabalho (transação, cancelar) | `pg`, `mysql2`, `sql.js`, `tedious`, `oracledb` | direto |
| Túneis | Local (`-L`), remoto (`-R`) e dinâmico (`-D`, SOCKS5) sobre uma sessão SSH | `ssh2` | pela sessão SSH |
| Cliente de API | HTTP/1.1 sobre http e https, com conexões reaproveitadas | (do mtsl) | direto, proxy HTTP, salto |
| Navegador | Uma página web numa aba isolada | Chromium | direto |

Detalhes que valem para todos:

- **Primeira conexão SSH**: o mtsl mostra a impressão digital da chave do servidor (SHA256, igual ao OpenSSH) e pergunta. Se a chave de um servidor conhecido mudar, a conexão é barrada até você decidir. Isso vale também quando o SSH é usado como salto.
- **Senha**: se estiver no cofre e o cofre estiver aberto, é usada; senão o mtsl pergunta e oferece guardar.
- **Banco em rede interna**: crie um túnel local no mtsl e aponte a sessão de banco para `127.0.0.1`.
- **Cliente de API com salto**: o encaminhamento é aberto antes do envio (a confirmação da chave não consome o tempo limite), reaproveitado entre requisições e fechado depois de 90 segundos sem uso. O cabeçalho `Host` e a conferência do certificado continuam valendo para o nome original.

## 6. O que ele coleta dos servidores

O mtsl não instala agente. O que aparece na tela vem da própria conexão da aba.

| O quê | De onde vem | Frequência | Fica guardado? |
|---|---|---|---|
| Monitor (CPU, memória, rede, discos, processos) | Um comando só, lido de `/proc` e de utilitários comuns do Linux, pela sessão SSH | A cada 5 segundos, com a aba do monitor aberta | Não: 10 minutos na memória, para o gráfico |
| Carga, memória e disco no rodapé | A mesma leitura, resumida | Com a aba SSH ativa | Não |
| Pasta atual do terminal | Aviso do shell (OSC 7) ou título da janela | A cada mudança | Não |
| Lista de arquivos | SFTP, FTP ou S3 | Ao abrir ou mudar de pasta | Não |
| Tabelas, colunas e índices | Catálogo do banco | Ao abrir a sessão e ao atualizar | Não |
| Relatórios do painel DBA | Consultas ao catálogo do banco | Quando você abre o painel | Não |
| Histórico de SQL | Os comandos que você executou | A cada execução | Sim (desligável em Ajustes) |
| Histórico do cliente de API | Método, endereço sem credenciais, status e tempo | A cada envio | Sim, 200 itens (desligável) |
| Gravação da sessão | A saída do terminal | Só quando você liga "Gravar" | Sim, na pasta de logs |
| Auditoria | Eventos: sessão aberta, cofre aberto, envio de API, exportação | A cada evento | Sim, sem senhas nem conteúdo |

**Nada disso sai do seu computador.** O mtsl não tem servidor próprio, conta, telemetria nem verificação de atualização. Ele só fala com os servidores que você cadastra. As exceções são opcionais e partem de um clique seu: o backup e a sincronização de senhas direto na conta, que falam com o Google ou a Microsoft para gravar um arquivo já cifrado, e a conferência de vazamentos do monitor de segurança, que envia ao serviço Have I Been Pwned só os 5 primeiros caracteres do SHA-1 de cada senha.

## 7. Onde os dados ficam

| Arquivo | Conteúdo | Proteção |
|---|---|---|
| `mtsl-data.json` | Sessões, pastas, macros, túneis, chaves de servidor conhecidas, preferências, scripts e histórico de SQL, coleções e ambientes de API | Senhas e tokens cifrados pelo cofre; o resto em texto, com permissão só do usuário |
| `mtsl-auditoria.log` | Registro de eventos | Cada linha leva o SHA-256 da anterior: alterar ou apagar uma linha é detectado |
| Pasta de logs | Gravações de terminal que você pediu | Texto |
| `mtsl-senhas.mtslsync` | Cópia de sincronização do gerenciador de senhas, no destino que você escolher | Cifrada com a senha de sincronização (Argon2id + AES-256-GCM) |
| `mtsl-org-*.mtslorg` | Arquivo da organização, na pasta compartilhada que o dono escolher | Cifrado; a chave de cada cofre vai só para quem tem permissão, e cada alteração é assinada |
| Registros da avaliação e da licença (pastas do usuário e do sistema e, no Windows, o registro) | Data do primeiro uso e um código calculado a partir do identificador da máquina | Sem dados pessoais e sem conteúdo seu; não saem do computador e podem permanecer depois da desinstalação |
| `*.mtslbackup` | Backup completo | Cifrado com senha própria (Argon2id + AES-256-GCM) |

Onde fica a pasta de dados:

- **Versão instalada**: `%APPDATA%\mtsl\`
- **Versão portátil**: pasta `mtsl-data` ao lado do executável (anda junto no pendrive)

O que nunca é gravado em texto: senhas de sessão, tokens e segredos do cliente de API, variáveis marcadas como secretas, a chave secreta do S3 e os tokens do backup na conta. Com o cofre trancado, um segredo digitado vale só até fechar o programa.

## 8. Como a busca funciona

**Busca única (Ctrl+Shift+K).** Um campo procura em seis fontes ao mesmo tempo:

| Fonte | Onde procura | Peso |
|---|---|---|
| Sessões | nome, host, usuário, pasta, anotações | nome ×4, host ×3, usuário ×2 |
| Ações do programa | nome da ação e palavras-chave | nome ×2 |
| Túneis | nome | ×2 |
| Temas | nome | ×2 |
| Macros | nome e texto | nome ×2 |
| Biblioteca de comandos | nome, comando e categoria | nome ×2 |

A pontuação de cada trecho é simples e previsível:

- o texto **começa** com o que foi digitado: 3 pontos;
- o que foi digitado está no **começo de uma palavra** (depois de espaço, hífen, ponto, barra, `@` ou `:`): 2 pontos;
- está **no meio**: 1 ponto.

Acentos e maiúsculas são ignorados (`producao` acha `Produção`). Os resultados saem agrupados e ordenados pela pontuação. Se o texto digitado parecer um destino (`usuário@host` ou `telnet://host`), Enter conecta direto, sem cadastrar a sessão.

Outras buscas:

- **Lista de sessões**: filtro por nome, host ou pasta, e por cor.
- **Terminal** (Ctrl+Shift+F): busca no texto da aba.
- **Editor e resposta de API** (Ctrl+F): buscar e substituir do CodeMirror.
- **IDE de banco**: filtro de objetos na árvore e de linhas na grade.
- **Cliente de API**: filtro por nome, método, endereço e pasta.

## 9. Segurança

**Cofre**
- A senha mestra passa pelo Argon2id (64 MiB, 3 passagens, 4 vias) e gera a chave que embrulha a chave de dados. A senha mestra não é gravada.
- Cada segredo é cifrado com AES-256-GCM e amarrado ao seu lugar (a sessão, a requisição, a variável): um valor copiado para outro lugar não abre.
- Trocar a senha mestra só reembrulha a chave de dados.
- O cofre tranca sozinho ao bloquear a tela, ao suspender o computador e depois de um tempo sem uso.
- Windows Hello é opcional e **está em validação** (ver limites).
- A chave do cofre não fica inteira e parada na memória, e cada senha é decifrada só no instante do uso. Há a opção de trancar o cofre ao minimizar a janela (Cofre → Segurança).

**Gerenciador de senhas**
- Cada item tem a própria chave (AES-256-GCM), sob a senha mestra com Argon2id. Cada cofre e subcofre também tem a própria chave, e o nome e o lugar do cofre são cifrados.
- A senha só aparece quando você pede; a confirmação antes de mostrar segredos pode ser a senha mestra ou o Windows Hello. Copiar limpa a área de transferência sozinho.
- A sincronização sai cifrada do computador: o provedor guarda bytes que não consegue ler. Em outro computador, a junção é por item e vale a alteração mais recente.
- A conferência de vazamentos é opcional e usa k-anonimato: só os 5 primeiros caracteres do SHA-1 de cada senha saem do computador.

**Organização e acessos**
- Cada pessoa tem uma identidade com chaves próprias, criadas no computador dela e cifradas pelo cofre. O dono confere a impressão digital por outro canal antes de incluir alguém.
- A chave de cada cofre, pasta de sessões ou coleção de API é entregue só a quem tem permissão (X25519 + AES-256-GCM). Sem ela, o conteúdo não abre, nem com o arquivo em mãos.
- Cada alteração é assinada (Ed25519). Onde o acesso é de leitura, a pessoa usa, mas não grava.
- Tirar um acesso ou vencer a validade troca as chaves na sincronização seguinte. O que a pessoa já copiou antes não pode ser apagado à distância.
- O bloqueio de recursos por perfil (Cliente de API, Túneis, Bancos de dados, Pacotes, Backup e exportação) é uma regra do programa naquele computador; a proteção por chave vale para cofres, pastas de sessões e coleções.

**Licença**
- A chave de licença é assinada pelo autor (Ed25519) e conferida no próprio computador, sem internet. O programa traz só a chave pública, que não é segredo.
- A chave pode ser emitida para valer em um computador específico e pode ter validade.

**Isolamento do aplicativo**
- Interface com `contextIsolation`, `sandbox` e sem `nodeIntegration`.
- Política de conteúdo (CSP): só scripts e estilos do próprio app; conexões só com a ponte local do RDP.
- Navegação bloqueada na janela principal.
- Travas do Electron no executável: não roda como Node.js, ignora `NODE_OPTIONS` e os argumentos de inspeção.
- O executável instalado recusa depuração remota.

**Pacote distribuído**
- O código próprio do mtsl vai juntado em dois arquivos (processo principal e interface) e ofuscado: nomes trocados, textos codificados, sem comentários. As bibliotecas de terceiros ficam como são publicadas.
- O aplicativo vai dentro de um arquivo só, `app.asar`. O executável só carrega o aplicativo a partir dele e confere o arquivo contra uma impressão digital gravada no próprio executável; se o `app.asar` for alterado, o programa não abre.
- Não há chave privada, semente ou senha embutida no programa. A proteção das senhas guardadas vem só da senha mestra (Argon2id) e do AES-256-GCM, e não depende de o código estar escondido: quem copiar o arquivo de dados e ler o código inteiro continua precisando da senha mestra.
- Ofuscação dificulta ler e copiar o código, mas não torna isso impossível. O instalador ainda não tem assinatura digital, então a integridade do próprio executável não é atestada pelo Windows.
- No cliente de API, um arquivo local só é enviado se tiver sido escolhido numa janela do sistema; arquivos apontados por uma coleção importada são ignorados.

**No uso**
- Chaves de servidor conferidas na primeira conexão e a cada reconexão.
- Senha copiada some da área de transferência depois de alguns segundos.
- Opção para esconder a janela de gravadores e capturas de tela.
- Auditoria encadeada, com tela própria (botão Auditoria): linha do tempo, filtros por área, pessoa e gravidade, selo de integridade e exportação.

## 10. Instalar e usar

Há dois executáveis; escolha um.

- **`mtsl-0.29.0-instalador.exe`**: instala só para o seu usuário (não pede administrador) em `%LOCALAPPDATA%\Programs\mtsl` e cria os atalhos.
- **`mtsl-0.29.0-portatil.exe`**: arquivo único, não instala nada. Os dados ficam na pasta `mtsl-data` ao lado do `.exe`.

Os executáveis **não têm assinatura digital**. Na primeira abertura o Windows pode mostrar o aviso do SmartScreen: confira o SHA-256 do arquivo (`Get-FileHash .\arquivo.exe` no PowerShell) e, se bater com o publicado, escolha "Mais informações" e "Executar assim mesmo".

No primeiro uso começa a avaliação de 30 dias, com tudo liberado e sem cadastro. Depois dela o programa segue no modo gratuito; a versão completa é ativada em Ajuda → Licença (ver a [seção 15](#15-licença-e-componentes-de-terceiros)).

Primeiros passos: **Sessão** (ou Ctrl+Shift+N) abre a janela com todos os tipos; **Ctrl+Shift+K** busca qualquer coisa; **Ctrl+Shift+A** (ou o cartão "Cliente de API" na janela Nova sessão) abre o cliente de API; **F1** mostra os atalhos.

## 11. Compilar a partir do código

Precisa do Node.js 22.12 ou mais novo (exigência do Electron 45 e do `@electron/packager`). Para gerar os `.exe`, também do NSIS (`makensis`).

```
npm install            # dependências
npm start              # abre o mtsl a partir do código
npm test               # testes do núcleo
npm run build:editor   # refaz src/renderer/vendor/editor.js (só se mudar o editor)
npm run dist:win       # gera a pasta do app, o instalador e o portátil em dist\
```

O empacotamento (`scripts/pack.js`) usa o `@electron/packager`, fecha o código próprio (`scripts/proteger.js`), monta o `app.asar`, liga as travas do Electron e chama o NSIS duas vezes (instalador e portátil). `node scripts/proteger.js <pasta>` monta uma cópia fechada do aplicativo para rodar os testes da janela contra o código ofuscado (`MTSL_APP_DIR=<pasta>`).

## 12. Testes

| Conjunto | Como rodar | O que cobre |
|---|---|---|
| Núcleo | `npm test` | 142 testes: cofre, backup, importações, rede, SSH (contra o OpenSSH local), bancos, cliente de API (contra servidores HTTP, HTTPS e proxy locais) |
| Interface | `xvfb-run -a node test/ui/run-ui.js` e `run-ui-v10.js` | 33 e 27 passos: o caminho do usuário pela janela de verdade |
| Cliente de API pela janela | `xvfb-run -a node test/ui/api-ui.js` | 19 passos: o cartão na janela Nova sessão, ambientes, envio, salvar, cURL, importação, execução de pasta, cofre trancado |

Os números acima foram registrados antes da chegada de senhas, organização e licença; os testes desses recursos não estão detalhados neste documento. Naquele registro todos passam, e as três suítes da janela passam também contra o código ofuscado. Os testes de servidor precisam de Linux, root e `openssh-server`; os de PostgreSQL e MariaDB só rodam se houver um servidor local de teste (foram conferidos com PostgreSQL 16 e MariaDB 10.11) e, sem ele, são pulados.

**O que não foi testado, e precisa ser antes de confiar:**

- **Nada foi executado em Windows.** Todos os testes rodam em Linux; os executáveis são gerados em Linux.
- A conferência de integridade do `app.asar` só existe no Windows e no macOS. Foi conferido que a impressão digital gravada no executável bate com o arquivo, mas a recusa de um `app.asar` alterado não foi vista rodando.
- SQL Server e Oracle não foram testados contra servidores reais.
- O RDP na aba foi testado contra o servidor RDP do FreeRDP, não contra um Windows.
- S3 foi testado contra um servidor simulado, não contra a AWS; FTPS não foi testado.
- Windows Hello não foi testado num computador com o Hello configurado.
- O backup direto na conta foi testado contra um servidor falso, não contra o Google e a Microsoft de verdade, e exige um ID de cliente OAuth registrado por você.
- A importação de YAML do Insomnia v5 foi testada com um arquivo montado à mão.

## 13. Limites conhecidos

- **Cliente de API**: fala HTTP/1.1 (sem HTTP/2 e HTTP/3); não tem WebSocket, gRPC, roteiros antes ou depois da requisição, OAuth 2.0 com login no navegador nem certificado de cliente (mTLS). Proxy só HTTP. Respostas acima de 50 MB são cortadas.
- **RDP na aba**: não cobre Kerberos, gateway, redirecionamentos nem vários monitores; para isso há o cliente do Windows. A ponte não confere o certificado do servidor (no NLA, a chave do servidor é amarrada à autenticação).
- **Banco de dados**: conexão direta (use um túnel para rede interna). SQLite é carregado inteiro na memória.
- **FTP**: sem proxy nem salto.
- **Mosh, X11 e XDMCP** dependem de programas instalados à parte.
- **Telnet** não tem criptografia: a senha trafega em claro, como em qualquer cliente Telnet.
- **Algoritmos SSH muito antigos** (`diffie-hellman-group1-sha1`, chave de host DSA) não são aceitos: a biblioteca de criptografia do Electron não os tem.
- **Organização**: tirar um acesso não apaga à distância o que a pessoa já copiou; troque as senhas mais sensíveis. A equipe precisa de uma pasta compartilhada (nuvem ou rede) para sincronizar.
- **Memória**: como em qualquer programa de desktop, enquanto o cofre está aberto as senhas em uso passam pela memória do processo; outro programa rodando com a sua conta e privilégio de depuração poderia lê-las. Trancar o cofre apaga a chave da memória.
- **Avaliação**: vale uma vez por computador. Reinstalar o programa ou apagar os dados dele não dá uma nova avaliação.
- **Idiomas**: a tradução cobre menus, barras e a tela de Senhas; o restante aparece em português.
- **Só Windows.** O código roda em Linux para os testes, mas não há pacote para Linux nem macOS.

A lista completa, por recurso, está em [docs/MANUAL.md](MANUAL.md#limites-conhecidos).

## 14. Outros documentos

- [docs/MANUAL.md](MANUAL.md): importação de sessões, opções avançadas por tipo de acesso, a janela, X11, atalhos.
- [docs/HISTORICO.md](HISTORICO.md): as novidades da versão atual.

## 15. Licença e componentes de terceiros

A partir da versão 0.27.0, o mtsl é distribuído sob uma licença proprietária com três modos:

| Modo | Quando vale | O que libera |
|---|---|---|
| Avaliação | 30 dias corridos a partir do primeiro uso, uma vez por computador | Todos os recursos |
| Modo gratuito | Depois da avaliação, sem prazo | Até 15 sessões de um único tipo (por exemplo, só SSH ou só RDP), cofre e senha mestra, ver, copiar e exportar o que você já guardou, backup e restauração |
| Versão completa | Enquanto houver uma chave de licença válida | Todos os tipos de sessão sem limite, terminal local, importação de sessões, macros e pacotes, gerenciador de senhas, cliente de API, organização e perfis de acesso, túneis, bancos de dados, área de trabalho remota (RDP, VNC, XDMCP) e backup automático na nuvem |

No modo gratuito, o tipo de sessão liberado é o da primeira sessão guardada, ou o que você fixar em Ajuda → Licença; depois de fixado, não dá para trocar. Em qualquer modo você continua podendo ver, copiar, exportar e fazer backup do que guardou.

Para ativar a versão completa, copie o código do computador em Ajuda → Licença, envie ao autor (`contato.tsl@pm.me`) e cole a chave recebida no mesmo lugar. A conferência é feita no próprio computador, sem internet.

Modificar, redistribuir, fazer engenharia reversa, contornar a avaliação ou a conferência da chave e usar o nome ou a logo em outro produto dependem de autorização do autor. O texto completo está no arquivo `LICENSE` e, no programa, em Sobre o mtsl.

A licença cobre o código, os ícones e a logo do mtsl. Os nomes e marcas de terceiros citados (MobaXterm, PuTTY, Postman, Insomnia, Windows, Linux e fabricantes) pertencem aos seus donos, aparecem só para indicar compatibilidade e não entram nela.

Componentes que acompanham o programa: Electron (MIT), Chromium (BSD-3-Clause e outras, em `LICENSES.chromium.html`), ssh2 (MIT), xterm.js e complementos (MIT), CodeMirror (MIT), node-pty (MIT), basic-ftp (MIT), serialport (MIT), hash-wasm (MIT), ws (MIT), yaml (ISC), IronRDP (MIT/Apache-2.0), noVNC (MPL-2.0), pg (MIT), mysql2 (MIT), sql.js (MIT), tedious (MIT), oracledb (Apache-2.0 ou UPL-1.0), sql-formatter (MIT), NSIS (zlib/libpng, só no instalador) e as fontes Archivo, Iosevka e JetBrains Mono (SIL Open Font License 1.1) e DejaVu Sans Mono (licença Bitstream Vera). Os textos das licenças acompanham o programa: em Sobre o mtsl, em `src/renderer/fonts/` e em `src/renderer/vendor/EDITOR-LICENSES.txt`.

A logo está em `assets/logo/`. O "m" são dois arcos (túneis) ligando três hastes (sessões); a última haste é o cursor do terminal.
