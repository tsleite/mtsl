# mtsl: manual de uso

Detalhes de cada recurso: importação, opções por tipo de acesso, a janela, X11, senhas, organização da equipe, licença, segurança, atalhos, o que foi testado e os limites conhecidos. O resumo do projeto está no [README](README.md); as novidades da versão atual, em [novidades](HISTORICO.md).

## Trazer as sessões do MobaXterm

Ferramentas → **Importar do MobaXterm…** (ou o atalho da tela inicial).

1. O mtsl procura o `MobaXterm.ini` em `%APPDATA%\MobaXterm` e em `Documentos\MobaXterm`. Se não achar, exporte no MobaXterm (botão direito em "User sessions" → "Export all sessions to file") e aponte o arquivo `.mxtsessions`.
2. Ele mostra o que vai entrar e o que fica de fora.
3. "Importar" cria as sessões na pasta `MobaXterm`, com as mesmas subpastas.

Entram sessões SSH, Telnet e RDP, com usuário, porta, chave privada, comando inicial, saltos de SSH e de RDP (viram sessões na pasta `MobaXterm/Saltos`), comentário, gravação de log e a cor da aba (vira a fita). VNC, serial, FTP e os demais tipos não têm equivalente e ficam de fora. Importar de novo não duplica.

**Senhas não são importadas.** O MobaXterm as guarda cifradas fora das sessões; o mtsl pede a senha na primeira conexão e pode guardá-la no próprio cofre.

O formato lido segue a documentação pública do arquivo de sessões (baseada na versão 26.3). Foi testado com arquivos de exemplo nesse formato e em formatos antigos, não com o seu arquivo real.

## Outras integrações

- **OpenSSH:** importa o `~/.ssh/config` e exporta as sessões nesse formato, que serve para `ssh`, `scp`, VS Code Remote e WinSCP.
- **Planilha (CSV):** importa hosts exportados de qualquer sistema (inventário, monitoramento, nuvem). Só a coluna do host é obrigatória; o mtsl reconhece cabeçalhos em português ou inglês: nome, host/ip/endereço, porta, usuário, tipo, grupo/pasta, cor, descrição, chave. Também exporta as sessões em CSV.
- **Windows:** o RDP pode abrir no cliente de Área de Trabalho Remota (veja RDP abaixo); links no terminal abrem no navegador padrão com Ctrl+clique.

## Opções avançadas por tipo de acesso

Em qualquer sessão, **Editar → Avançado** abre as opções abaixo. A seção vem recolhida e só mostra o que vale para o tipo escolhido (SSH, Telnet ou RDP).

**Para todos os tipos**

- **Proxy por sessão:** SOCKS5 ou HTTP (CONNECT), sem autenticação. O nome do servidor é entregue ao proxy, que o resolve. Em SSH e Telnet a conexão sai direto pelo proxy; em RDP o mtsl abre uma porta local e leva por ela a conexão do cliente do Windows, que não fala com proxy. Numa sessão com salto, vale o proxy configurado na sessão de salto.
- **Wake-on-LAN:** informe o endereço MAC da máquina. "Acordar a máquina" fica no botão direito da sessão; com "Acordar antes de conectar" marcado, o mtsl envia o pacote, espera a porta responder (até 90 segundos) e só então conecta. O pacote é de difusão: só alcança máquinas na mesma rede local deste computador.
- **Testar a conexão** (botão direito da sessão): mostra, etapa por etapa e com o tempo de cada uma, se o nome resolve, se a porta abre e o que o servidor responde: a versão do servidor SSH, a primeira linha do Telnet ou a segurança escolhida pelo servidor RDP (clássica, TLS ou NLA). Não envia usuário nem senha. Com salto, o teste vai até o salto; com proxy, passa por ele.
- **Tempo limite** da conexão, por sessão (SSH e Telnet).

**SSH**

- **Aceitar algoritmos antigos:** para switches, roteadores e firewalls com firmware velho. Acrescenta a troca de chaves `diffie-hellman-group14-sha1` e `diffie-hellman-group-exchange-sha1`, as cifras `aes*-cbc` e `3des-cbc` e os MACs `hmac-md5`, `hmac-sha1-96` e `hmac-md5-96`. Eles entram no fim da lista: com um servidor atual, a negociação continua escolhendo os algoritmos atuais. Sem a opção, o mtsl explica que não há algoritmo em comum e aponta para ela.
- **Encaminhar o agente SSH:** o servidor passa a usar as chaves deste computador para seguir a outros servidores, sem que as chaves saiam daqui. Ligue só em servidores em que você confia.
- **Compressão** do tráfego, para links lentos, e **keep-alive** próprio da sessão (em branco vale o das Preferências; zero desliga).
- **Tecla Backspace:** `^?` (o usual) ou `^H`, para equipamentos antigos.
- **Reconexão automática:** marque "Reconectar sozinho se a conexão cair" na sessão. Se a rede oscilar ou o servidor reiniciar, o mtsl tenta de novo sozinho, até cinco vezes, com espera crescente. Sair com `exit` ou fechar a aba não dispara a reconexão.
- **Monitor do servidor:** o rodapé mostra carga, memória e disco do servidor da aba ativa (Linux), lidos pela própria conexão a cada 5 segundos. Desliga em Preferências.
- **Busca, links e salto:** Ctrl+Shift+F busca no terminal, Ctrl+clique abre links, e "Saltar por" encadeia bastions.

**Telnet**

- **Entrar sozinho:** responde uma vez ao pedido de usuário e uma vez ao de senha, com a senha guardada no cofre, e só nos primeiros 30 segundos da sessão. Um pedido de senha que apareça depois (o `enable` de um switch, por exemplo) não recebe nada sozinho. A senha não aparece na tela nem fica em claro no disco.
- **Tecla Enter:** CR (o usual), CR+LF ou LF, conforme o equipamento.
- **Tecla Backspace**, **tempo limite**, **proxy** e **Wake-on-LAN**, como acima.

**RDP**

O RDP tem dois modos. O padrão é **dentro da aba**: a área de trabalho remota aparece numa aba do mtsl, com direto, proxy ou salto SSH. O outro é o **cliente do Windows** (`mstsc`), usado quando "Abrir o RDP dentro da aba" está desligado em Ajustes ou quando a sessão tem RD Gateway. As opções da tabela abaixo valem para o cliente do Windows.

No modo do cliente do Windows, o mtsl monta um arquivo `.rdp` com as opções da sessão e o entrega ao `mstsc`. "Ver o arquivo .rdp", no botão direito, mostra exatamente o que será usado; "Salvar o arquivo .rdp…" grava uma cópia para abrir fora do mtsl. A senha nunca entra no arquivo: quem pede é o Windows.

| Opção da sessão | No arquivo `.rdp` ou no `mstsc` |
|---|---|
| Tamanho: janela, resolução fixa, tela cheia, todos os monitores | `screen mode id`, `desktopwidth`, `desktopheight`, `use multimon` |
| Monitores (com "Todos os monitores") | `selectedmonitors` |
| Ajustar a imagem ao tamanho da janela | `smart sizing:i:1` e `dynamic resolution:i:0` |
| Área de transferência, som, microfone | `redirectclipboard`, `audiomode`, `audiocapturemode` |
| Discos: todos ou só as letras escolhidas | `drivestoredirect:s:*` ou `drivestoredirect:s:C:\;E:\;` |
| Impressoras, cartões inteligentes, câmera, USB | `redirectprinters`, `redirectsmartcards`, `camerastoredirect:s:*`, `usbdevicestoredirect:s:*` |
| Teclas do Windows (Alt+Tab, tecla Windows) | `keyboardhook`: 0 neste computador, 1 no servidor; sem escolha vale o padrão do cliente (só em tela cheia) |
| Abrir um programa em vez da área de trabalho | `alternate shell` |
| Autenticação no nível da rede (NLA) | `enablecredsspsupport` |
| Não conectar se a identidade do servidor não for confirmada | `authentication level:i:1` (o padrão do mtsl é 2: avisa e deixa escolher) |
| Reconectar sozinho | `autoreconnection enabled` |
| RD Gateway | `gatewayhostname`, `gatewayusagemethod`, `gatewayprofileusagemethod` |
| Sessão administrativa (console) | `mstsc /admin` e `administrative session:i:1` |
| Proteção da senha: Restricted Admin ou Remote Credential Guard | `mstsc /restrictedAdmin` ou `mstsc /remoteGuard` |
| Modo público | `mstsc /public` |

As propriedades seguem a lista "Supported RDP properties" da Microsoft e as opções de linha de comando seguem a página do `mstsc`. Duas linhas do arquivo não estão nessa lista: `prompt for credentials:i:1` e `administrative session:i:1`. A primeira é só um reforço, porque o mtsl não grava senha e o Windows pede a credencial de qualquer forma; a segunda acompanha a opção documentada `/admin`.

**Exemplos de acesso a servidores Windows por RDP**

1. **Direto, na rede interna:** tipo RDP, host e usuário (`DOMINIO\usuario`). Para servidores sensíveis, marque "Não conectar se a identidade do servidor não for confirmada".
2. **Servidor atrás de bastion:** em "Saltar por", escolha uma sessão SSH. O mtsl abre um túnel SSH até o servidor Windows e aponta o cliente RDP para ele; o túnel fecha quando a janela do RDP fecha.
3. **Por proxy da filial, ligando a máquina antes:** preencha o proxy e o MAC e marque "Acordar antes de conectar".
4. **Só um programa:** "Abrir um programa" com o caminho no servidor (por exemplo o ERP), com impressoras ligadas.
5. **Administração sem deixar a senha no servidor:** "Sessão administrativa" com "Restricted Admin". O servidor precisa aceitar esse modo e a conta precisa ser administradora.
6. **Windows Server Core:** se o servidor tem o OpenSSH Server, use uma sessão SSH comum; o terminal abre no PowerShell ou no `cmd` do servidor.

## Monitoramento, auditoria e biblioteca de comandos

- **Monitoramento por sessão:** o rodapé mostra carga, memória, disco e tempo no ar do servidor da aba ativa. Cada sessão SSH tem a opção "Mostrar o monitoramento desta sessão no rodapé"; em Preferências dá para desligar para todas.
- **Tela de auditoria:** o botão Auditoria da barra abre a linha do tempo de quem fez o quê, com filtros por área, pessoa, gravidade e texto, o selo de integridade (cada linha confere com a anterior) e a exportação.
- **Auditoria:** o arquivo `mtsl-auditoria.log`, na pasta de dados, registra em texto (uma linha JSON por evento) sessões abertas e encerradas, quedas, túneis, macros enviadas, uso do multi-exec, comandos da biblioteca, importações, criação e aberturas do cofre (inclusive senha mestra recusada). Não registra senhas nem o que você digita no terminal. Abra por Ferramentas → "Abrir o registro de auditoria".
- **Biblioteca de comandos:** no painel Macros, 149 comandos do básico ao avançado, em 17 assuntos (sistema, processos, disco, rede, logs, serviços, pacotes, segurança, web e banco, contêineres, observabilidade, usuários e cinco famílias de equipamentos de rede), com busca. O clique escreve o comando na aba ativa sem teclar Enter, para você conferir e completar antes de rodar.

## A janela

A interface tem dois tons: a tela de fundo (topo, trilho, lateral e rodapé, sem divisórias) e o cartão do terminal. A cor forte fica para a fita da sessão.

- **Barra de comando (centro do topo, `Ctrl+Shift+K`):** um campo só para achar tudo. Digite parte do nome e ela mostra sessões, ações do programa, túneis, temas, macros e comandos da biblioteca, com o trecho encontrado em destaque. A busca ignora acentos e maiúsculas. Com o campo vazio aparecem as favoritas, as recentes e as ações mais usadas. `usuário@host`, `host:porta` ou `telnet://host` conecta direto, sem salvar a sessão. Setas escolhem, Enter abre, Esc fecha.
- **Favoritas:** a estrela na linha da sessão (ou "Fixar nas favoritas" no botão direito) fixa a sessão no topo da lista, na tela inicial e na barra de comando.
- **Filtro por fita:** abaixo do campo de filtro, um toque numa cor mostra só as sessões daquele ambiente; a estrela mostra só as favoritas.
- **Menu do programa (topo, à esquerda):** Sessões, Abas, Exibir, Ferramentas, Cofre, Ajustes e Ajuda, com ícones e atalhos. `F10` leva ao menu; as setas andam por ele.
- **Barra de ferramentas:** Sessão, Local, Dividir, Multi-exec, Túneis, API, Pacotes e Tela cheia. Em Ajustes dá para mostrar só os ícones.
- **Trilho à esquerda:** troca entre Sessões, Arquivos, Macros, Túneis e Monitor. Clicar de novo no painel aberto recolhe a lateral e o terminal ganha a largura toda; `Ctrl+Shift+B` faz o mesmo. No pé do trilho ficam Preferências e Sobre.
- **Abas:** em cápsula, com a fita da sessão. O "+" ao lado abre a barra de comando.
- **Tela inicial:** favoritas em cartões, atalhos para criar e importar, as sessões usadas por último e os atalhos do teclado.
- **Rodapé:** estado da aba ativa, medidores do servidor (carga, memória e disco, com barra que muda de cor em 75% e 90%), túneis no ar, cofre e versão.
- **Preferências:** os temas aparecem como miniaturas e mudam na hora ("Cancelar" desfaz). "Tamanho da interface" amplia ou reduz tudo de uma vez (90% a 150%), para telas 4K ou notebooks pequenos.

### Tipografia

- **Interface:** Archivo, com pesos mais leves e números alinhados em colunas.
- **Terminal e textos técnicos:** Iosevka, que acompanha o programa. Ela é estreita: no mesmo espaço cabem cerca de 20% mais colunas do que com Consolas ou Cascadia. Em Preferências → "Fonte do terminal" dá para trocar por JetBrains Mono (também incluída), pela fonte do sistema ou por qualquer fonte instalada. "Espaço entre linhas" escolhe entre compacto (padrão, mais linhas na tela), confortável e amplo.
- As fontes são arquivos locais; nada é baixado da internet. `python3 scripts/build-fonts.py` refaz os arquivos (a Iosevka é reduzida de 1 MB para cerca de 90 kB por peso, mantendo acentos, setas, caixas, blocos e Powerline).

## Organização e aparência

- **Pastas em árvore:** escreva `Produção/Zabbix` no campo Pasta para criar subpastas. Arraste uma sessão para outra pasta; pelo botão direito na pasta dá para renomear ou mover, abrir todas as sessões de uma vez e desfazer a pasta sem apagar nada.
- **Recentes:** com oito sessões ou mais, as cinco últimas usadas aparecem no topo.
- **Identidade de cada sessão:** uma fita de cor e um ícone, com cor e quadro próprios.
  - **Galeria:** 48 desenhos do mtsl em quatro categorias (Sistemas; Equipamentos; Serviços; Segurança, lugares e pessoas), com busca pelo nome: roteador, firewall, switch, Wi-Fi, balanceador, storage, banco de dados, máquina virtual, cluster, DNS, e-mail, API, fila, backup, monitoramento e outros.
  - **Cor do ícone:** dez cores prontas ou qualquer outra. Sem cor própria, o ícone acompanha a fita.
  - **Quadro do ícone:** suave (padrão), cheio na cor do ícone (o que mais se destaca na lista) ou sem quadro.
  - **Sigla do fabricante** de até 4 caracteres (HP, DELL, CSC, FTNT) ou uma **imagem sua**: em "Adicionar imagem" você escolhe o arquivo do logotipo que tem do fabricante (PNG, SVG, JPG, WEBP, GIF ou ICO, até 256 kB) e ele fica disponível para todas as sessões.
  - O ícone aparece na lista, na aba, na tela inicial e na barra de comando.
- **Identidade de cada pasta:** botão direito na pasta → "Ícone e cor da pasta…". Renomear ou mover a pasta leva o ícone e a cor junto.
- Os desenhos foram feitos para este projeto. O mtsl não copia os ícones do MobaXterm nem traz logotipos de fabricantes ou de sistemas, porque são arte e marcas dos donos; para isso existe a imagem própria.
- **Aparência:** dezessete temas, seis cores de destaque, fonte e tamanho do terminal. Escuros: Grafite, Noite, Carbono, Oceano, Floresta e Aurora. Skins com degradê, brilho ou vidro: Neon, Poente e Vidro. Skins de impacto: Holograma (fundo iridescente que se move devagar), Synthwave (grade e sol), Fósforo (monitor verde com linhas de varredura), Cyber (cantos cortados) e Cristal (vidro claro). Claros: Papel, Areia e Lavanda. A animação do Holograma para quando o Windows está com "reduzir movimento" ligado. A folha com todos está em `assets/temas.png`.

## Recurso por recurso, comparado ao MobaXterm

"Testado" quer dizer coberto por teste automático neste projeto (veja "O que foi testado").

| Recurso | No MobaXterm Home | No mtsl | Situação |
|---|---|---|---|
| Sessões salvas | até 12 | sem limite, com pastas, busca e fita de cor por ambiente | nativo, testado |
| SSH em abas | sim | agente, arquivo de chave, senha e verificação interativa (dois fatores) | nativo, testado |
| Salto por bastion (gateway SSH) | sim | campo "Saltar por", encadeável | nativo, testado |
| Chave de host | sim | pergunta na primeira conexão e barra se a chave mudar | nativo, testado |
| Navegador SFTP lateral | sim | enviar e baixar arquivos e pastas inteiras, arrastar e soltar, renomear, apagar | nativo, testado |
| Editor de arquivo remoto | MobaTextEditor | editor embutido; avisa se o arquivo mudou no servidor; preserva CRLF | nativo, testado |
| Túneis SSH | até 2 | sem limite: local, remoto e SOCKS5; início automático; reconexão | nativo, testado |
| Macros | até 4 | sem limite; envia texto (não grava teclas) | nativo, testado |
| MultiExec | sim | digita, cola e envia macro em todas as abas | nativo, testado |
| Tela dividida | sim | 2 lado a lado, 4, 6 ou 9 em grade | nativo, testado |
| Senha mestra | sim | cofre AES-256-GCM, chave derivada por Argon2id | nativo, testado |
| Gerador de chaves | MobaKeyGen | Ed25519, RSA 4096, ECDSA; autoriza a chave no servidor com um clique | nativo, testado |
| Agente SSH | MobAgent | usa o agente OpenSSH do Windows ou o Pageant | nativo, testado no Linux |
| Log da sessão | sim | grava a saída em texto limpo, por sessão | nativo, testado |
| Telnet | sim | sim | nativo, testado |
| Terminal local | bash com Cygwin | PowerShell, Prompt de Comando, WSL e Git Bash | nativo; testado no Linux, não no Windows |
| Colagem protegida | sim (v26) | confirma antes de colar várias linhas | nativo, testado |
| Importar sessões | PuTTY e outros | MobaXterm (`MobaXterm.ini` ou `.mxtsessions`), PuTTY, KiTTY, mRemoteNG, `~/.ssh/config` e planilha CSV | nativo, testado com arquivos de exemplo |
| Exportar sessões | arquivo próprio | formato do OpenSSH e CSV | nativo, testado |
| Pastas de sessões | sim | árvore com subpastas, arrastar, renomear, abrir todas, recentes | nativo, testado (arrastar: não automatizado) |
| Ícones e temas | ícones por sessão, skins | galeria de 48 desenhos próprios com cor e quadro por sessão, sigla, imagem sua, ícone e cor por pasta, 17 temas, 6 cores de destaque | nativo, testado |
| Busca no terminal | sim | Ctrl+Shift+F | nativo, testado |
| Links no terminal | sim | Ctrl+clique abre no navegador | nativo; clique não automatizado |
| Desenho do terminal | CPU | placa de vídeo, com retorno automático ao modo comum | nativo; a aceleração em si não foi medida |
| Teste de portas | scanner de portas | testa portas TCP de um host | nativo, testado |
| X11 (aplicativos gráficos) | servidor X embutido | encaminhamento X11 para um servidor X que você instala (VcXsrv, Xming, X410), com troca de cookie como no OpenSSH | integrado; testado com Xvfb |
| RDP | motor próprio, em aba | dentro da aba (IronRDP), com direto, proxy ou salto SSH; ou no cliente do Windows, com tamanho, monitores, área de transferência, discos, impressoras, microfone, câmera, USB, programa único, NLA, console, Restricted Admin, Remote Credential Guard e RD Gateway | na aba: testado contra o servidor RDP do FreeRDP com NLA, não contra um Windows; cliente do Windows: arquivo .rdp e opções do mstsc testados, o cliente em si não |
| Proxy por sessão | SOCKS e HTTP | SOCKS5 e HTTP CONNECT, sem autenticação, em SSH, Telnet, RDP e VNC | nativo, testado |
| Algoritmos SSH antigos | sim | opção por sessão; sem `group1-sha1` e sem chave de host DSA (veja "Limites conhecidos") | nativo, testado contra sshd restrito |
| Encaminhar o agente, compressão, keep-alive | sim | por sessão | nativo, testado |
| Login automático no Telnet | sim | usuário e senha do cofre, uma vez, no começo da sessão | nativo, testado com equipamento simulado |
| Wake-on-LAN | ferramenta de rede | por sessão, pelo menu ou antes de conectar | nativo; pacote testado, máquina acordando não |
| Teste de conexão | ping e scanner | nome, porta e resposta do protocolo (SSH, Telnet, RDP), com tempos | nativo, testado; RDP conferido contra xrdp |
| Reconexão automática | sim | por sessão, até cinco tentativas | nativo; detecção de queda testada |
| Monitor do servidor | barra de monitoramento | carga, memória e disco no rodapé; painel Monitor com CPU, memória, rede, discos e processos | nativo, testado |
| VNC | sim | dentro da aba (noVNC), com senha do cofre, proxy e salto SSH | nativo, testado contra x11vnc |
| Serial, FTP, S3 | sim | porta serial, FTP/FTPS e S3 em abas próprias | nativo; FTP e serial testados no Linux; S3 testado contra um servidor simulado; FTPS não testado |
| Mosh, Rsh/Rlogin, XDMCP | sim | abre o cliente instalado no computador (Mosh, rsh) ou o servidor X instalado (XDMCP) | integrado; Mosh conferido no Linux, o resto não testado no Windows |
| Comandos Unix e pacotes (Cygwin) | sim | não tem; use WSL ou Git Bash pelo terminal local | fora |
| Servidores embutidos (TFTP, FTP, HTTP, NFS, Cron) | sim, 360 s por vez | não tem | fora |
| Realce de palavras no terminal, plugins, MobaDiff | sim | não tem | fora |

Por que algumas linhas ficaram fora: servidor X e ambiente Cygwin são produtos inteiros. Recriá-los com qualidade não cabe num projeto assim; onde existe um componente gratuito equivalente, o mtsl se integra a ele em vez de embutir.

Fora desta comparação, o mtsl tem ainda a IDE de banco de dados, o editor de código e o cliente de API, descritos no [README](README.md).

## Como usar X11

1. Instale e abra um servidor X no Windows (por exemplo o VcXsrv).
2. Na sessão SSH, marque "Encaminhar X11".
3. Conecte e rode o aplicativo gráfico no servidor (`xclock`, por exemplo).

O display padrão é `localhost:0.0`; mude em Preferências se o seu servidor X usa outro. O servidor remoto precisa de `X11Forwarding yes` e do pacote `xauth`.

## Senhas

O gerenciador de senhas abre pelo botão Senhas ou por `Ctrl+Shift+S`. Ele usa o mesmo cofre e a mesma senha mestra das sessões.

- **Tipos de item:** logins (com usuário, senha, endereços e código de 2 fatores), notas, cartões e identidades.
- **Cofres e subcofres:** até 4 níveis, por exemplo `Trabalho / Clientes / Cliente`. Cada cofre e subcofre tem a própria chave, e o nome e o lugar também são cifrados.
- **Categorias:** com cor e ícone. "Categorizar automaticamente" olha só o nome e o endereço de cada item, nunca a senha, e nada sai do computador.
- **Busca rápida:** `Ctrl+Shift+Espaço` abre uma janela por cima de qualquer aba. Ela acha o item por parte do nome, usuário, site, categoria ou cofre, tolera letra faltando e copia pelo teclado: `Enter` copia a senha, `Ctrl+U` o usuário e `Ctrl+O` abre o site.
- **Cópia:** botões para copiar usuário, senha, código ou "usuário, depois senha". A área de transferência é limpa sozinha depois de alguns segundos.
- **Monitor de segurança:** aponta senhas fracas, repetidas, sem troca há mais de um ano e logins sem código de 2 fatores. "Conferir agora" consulta vazamentos conhecidos por k-anonimato: só os 5 primeiros caracteres do SHA-1 de cada senha saem do computador.
- **Lixeira:** o item excluído fica na lixeira por 7, 15 ou 30 dias, à sua escolha.
- **Esvaziar e excluir tudo:** pedem a palavra de confirmação digitada e a sua identidade (senha mestra ou Windows Hello).
- **Importar e exportar:** importa o CSV exportado pelo navegador, o JSON do Bitwarden e o arquivo cifrado do próprio mtsl; exporta tudo em um arquivo cifrado.
- **Sincronização:** direto na conta Google Drive ou OneDrive, ou por uma pasta que o seu serviço de nuvem já sincroniza. O arquivo `mtsl-senhas.mtslsync` sai cifrado com a senha de sincronização (12 caracteres ou mais). Em outro computador, use o mesmo destino e a mesma senha; a junção é por item e vale a alteração mais recente.

## Organização e acessos

Em Organização (barra ou menu Cofre), o dono decide o que cada pessoa da equipe vê. A restrição é por chave: quem não tem permissão não recebe a chave do cofre.

1. **Cada pessoa cria a identidade.** Em Organização → Minha identidade, no computador dela, e copia o código de identidade.
2. **O dono cria a organização** e escolhe a pasta compartilhada (na nuvem ou na rede). Nela fica o arquivo cifrado que a equipe lê.
3. **O dono monta os perfis.** Na matriz "Quem acessa o quê", cada casa é Edição, Leitura ou sem acesso, para cofres de senhas, pastas de sessões e coleções de API. Subcofres seguem o cofre acima, salvo regra própria.
4. **O dono inclui as pessoas.** Cola o código de identidade de cada uma, confere a impressão digital por telefone ou pessoalmente, escolhe o perfil e a validade do acesso.
5. **A pessoa entra.** Cola o convite e aponta a mesma pasta compartilhada. Os cofres liberados aparecem em Senhas, as pastas na lista de sessões e as coleções no Cliente de API.

O que mais vale saber:

- Onde o acesso é de leitura, a pessoa usa, mas não altera.
- O perfil também pode bloquear recursos do programa no computador de quem o recebe: Cliente de API, Túneis, Bancos de dados, Pacotes, Backup e exportação.
- Vencida a validade ou retirado o acesso, as chaves dos cofres que a pessoa recebia são trocadas na sincronização seguinte.
- O que a pessoa já copiou antes não pode ser apagado à distância: troque as senhas mais sensíveis.
- O convite não dá acesso sozinho: só entra quem o dono incluiu.

## Licença

Ajuda → Licença (ou o botão Licença) mostra a situação do computador.

- **Avaliação:** 30 dias com tudo liberado, uma vez por computador, contados do primeiro uso.
- **Modo gratuito:** depois da avaliação, sem prazo. Libera até 15 sessões de um único tipo, o cofre com senha mestra, a consulta e a exportação do que você já guardou, e o backup e a restauração. O tipo liberado é o da primeira sessão guardada ou o que você fixar na janela de licença; depois de fixado, não dá para trocar.
- **Versão completa:** copie o "Código deste computador", envie ao autor (`contato.tsl@pm.me`), cole a chave recebida (ela começa por `MTSL-`) e clique em Ativar. Não precisa de internet.
- **Remover a licença** de um computador volta para a avaliação ou para o modo gratuito ali. A chave continua válida: guarde-a para ativar de novo.
- Em qualquer modo, o que você guardou continua seu: dá para ver, copiar, exportar e fazer backup.

## Segurança

- **Senhas.** Sem cofre, nenhuma senha é guardada: o mtsl pergunta a cada conexão. Com o cofre, as senhas ficam cifradas com AES-256-GCM; a chave nasce da senha mestra (Argon2id) e a senha mestra não é gravada. Esquecer a senha mestra significa perder as senhas guardadas.
- **Cofre que se tranca sozinho.** Depois de 30 minutos sem uso (ajustável em Preferências), o cofre é trancado e a chave sai da memória.
- **Chave de host.** Na primeira conexão o mtsl mostra a impressão digital (mesmo formato do OpenSSH). Se a chave de um host conhecido mudar, a conexão para até você decidir.
- **Usuário.** Sessão sem usuário pergunta com qual usuário entrar, em vez de tentar o login do Windows em silêncio.
- **X11.** O servidor remoto recebe um cookie falso por sessão; só quem o apresenta chega ao seu servidor X.
- **Interface isolada.** A janela roda sem acesso ao Node (sandbox, `contextIsolation`), com política de conteúdo restrita, e fala com o núcleo por uma lista fechada de métodos. Navegação, novas janelas, webviews e pedidos de permissão (câmera, microfone, localização) são negados.
- **Executável travado.** O `mtsl.exe` não pode ser usado como um Node genérico, ignora `NODE_OPTIONS` e não aceita depurador pela linha de comando.
- **Rede.** O app só abre portas locais (`127.0.0.1`) para os túneis que você cria, para a ponte do RDP na aba e para o salto do cliente de API, e não fala com nenhum servidor além dos seus. As exceções são opcionais: o backup e a sincronização de senhas direto na conta, que falam com o Google ou a Microsoft, e a conferência de vazamentos do monitor de segurança.
- **O que fica em disco.** `mtsl-data.json` tem sessões, macros, túneis, hosts conhecidos, preferências, scripts e histórico de SQL e coleções de API, em texto, mais as senhas e os tokens cifrados. Os logs de sessão, se ligados, ficam em `Documentos\mtsl-logs`.
- **O que ainda falta.** Os executáveis não são assinados digitalmente, e não há atualização automática: versões novas são instaladas à mão.

## Atalhos

A lista também aparece no programa, em Ajuda ou com `F1`.

| Tecla | O que faz |
|---|---|
| Ctrl+Shift+K | Buscar sessões, ações e comandos; conectar em `usuário@host` |
| Ctrl+Shift+N | Nova sessão (janela com todos os tipos) |
| Ctrl+Shift+T | Terminal local |
| Ctrl+Shift+O | Abrir arquivo no editor de código |
| Ctrl+Shift+A | Cliente de API |
| Ctrl+Shift+S | Senhas |
| Ctrl+Shift+Espaço | Busca rápida de senhas, de qualquer aba |
| Ctrl+Enter, Ctrl+S | Cliente de API: enviar a requisição, salvar na coleção |
| Ctrl+Enter | IDE de banco: executar o comando sob o cursor (ou a seleção) |
| Ctrl+Shift+Enter, F5 | IDE de banco: executar o script inteiro |
| Ctrl+E | IDE de banco: plano de execução |
| Alt+Shift+F | IDE de banco: formatar o SQL |
| Ctrl+Espaço | Editor: completar nomes (tabelas, colunas, palavras-chave) |
| Ctrl+/ | Editor: comentar ou descomentar |
| Ctrl+F, Ctrl+G | Editor: buscar e substituir, ir para a linha |
| Ctrl+Shift+R | Reconectar a aba |
| Ctrl+, | Preferências |
| F10 | Ir para o menu do programa (setas para andar) |
| Ctrl+Shift+W | Fechar a aba |
| Ctrl+Tab, Ctrl+Shift+Tab | Próxima aba, aba anterior |
| Ctrl+Shift+M | Multi-exec: digitar em todas as abas |
| Ctrl+Shift+F | Buscar no terminal |
| Ctrl+Shift+B | Mostrar ou recolher a lateral |
| Ctrl+Shift+C, Ctrl+Shift+V | Copiar a seleção, colar |
| Shift+Insert | Colar |
| Ctrl+clique | Abrir um link do terminal no navegador |
| F1 | Lista de atalhos |
| F11 | Tela cheia |
| Ctrl+Shift+L | Abrir ou trancar o cofre (muda em Ajustes) |
| Ctrl+D | Fechar a aba (no terminal: sair do shell) |
| Enter numa aba encerrada | Reconectar |

## O que foi testado

Situação registrada antes da chegada de senhas, organização e licença; esses recursos não estão nesta lista. Tudo abaixo roda em Linux, contra servidores de verdade em localhost: OpenSSH 9.6, PostgreSQL 16, MariaDB 10.11, um servidor FTP (ftp-srv), um servidor VNC (x11vnc com senha), servidores HTTP, HTTPS e proxy montados no próprio teste e um par de pseudo-terminais no lugar do cabo serial.

- `npm test`: 142 testes do núcleo, todos passando. Cobrem autenticação SSH, chave de host, terminal, SFTP, editor, salto, túneis, X11, Telnet, cofre (Argon2id e AES-256-GCM), backup com e sem cifra, importadores (MobaXterm, PuTTY, KiTTY, mRemoteNG, `~/.ssh/config`, CSV), os tipos de sessão, proxy, monitor, FTP, porta serial, ponte do RDP, assinatura do S3, bancos de dados (SQLite sempre; PostgreSQL e MariaDB quando há servidor local de teste, senão os dois testes são pulados), roteiro do Windows Hello (só o texto do roteiro) e o cliente de API (envio, redirecionamento, compactação, cookies, proxy, TLS, OAuth 2.0 por credenciais do cliente, verificações, cURL, importadores e cofre).
- `xvfb-run -a node test/ui/run-ui.js`: 33 passos na janela real do aplicativo, do assistente de importação até as opções avançadas de SSH.
- `xvfb-run -a node test/ui/run-ui-v10.js`: 27 passos na janela real: barra de ferramentas, arquivos, SFTP em aba, FTP, VNC, serial, shell, macros, navegador, pacotes, backup, restauração e remoção total.
- `xvfb-run -a node test/ui/api-ui.js`: 19 passos na janela real para o cliente de API.
- Cliente de API por salto SSH conferido de ponta a ponta (mtsl → sshd → servidor HTTP), com o canal `direct-tcpip` visto no registro do sshd.
- Sessão Mosh de verdade (mtsl → cliente `mosh` → sshd → `mosh-server`) conferida à parte, no Linux.
- `scratch/legacy-check.js`: confere cada algoritmo SSH antigo contra um sshd que só oferece aquele algoritmo.

Os testes de servidor precisam de Linux, root e `openssh-server`; fora disso eles são pulados.

**Não testado:** nada foi executado no Windows. O instalador e o portátil foram compilados, mas não executados: o instalador, a atualização por cima, o desinstalador e a remoção do programa pelo próprio mtsl não foram vistos rodando (o Wine não funciona neste ambiente). Também não passaram por teste no Windows: terminal local (ConPTY), portas COM reais, agente OpenSSH do Windows, Pageant, cliente RDP (`mstsc`), RDP na aba contra um Windows (foi testado contra o servidor do FreeRDP), Windows Hello, leitura do registro do PuTTY/KiTTY por `reg.exe` (o leitor foi testado com uma saída de exemplo), Mosh pelo WSL/MSYS2/Cygwin, início do servidor X (VcXsrv, Xming), XDMCP, `winget`, shells MSYS2/Cygwin/BusyBox e arrastar arquivos do Explorer. SQL Server e Oracle não foram testados contra servidores reais. FTPS (TLS) não foi testado contra um servidor; só o FTP comum. S3 foi testado contra um servidor simulado, não contra a AWS. O backup direto na conta foi testado contra um servidor falso, não contra o Google e a Microsoft.

## Limites conhecidos

- Chaves PuTTY `.ppk` versão 3 podem não abrir; converta para o formato OpenSSH no PuTTYgen.
- Uma transferência em andamento não tem botão de cancelar; fechar a aba interrompe.
- Apagar pela lateral remove arquivos e pastas vazias. Para pastas com conteúdo, use `rm -r` no terminal.
- O editor remoto abre arquivos de texto de até 2 MB.
- O RDP na aba não cobre Kerberos, gateway, redirecionamentos nem vários monitores; para isso há o cliente do Windows (`mstsc`). A ponte não confere o certificado do servidor (no NLA, a chave do servidor é amarrada à autenticação).
- A importação do MobaXterm traz SSH, Telnet e RDP; sessões VNC, FTP, SFTP e Serial do MobaXterm ainda não são convertidas.
- Os tipos novos (VNC, SFTP, FTP, Serial, Mosh, Shell, Arquivos, Navegador, XDMCP) não têm a galeria de ícones no formulário; usam o ícone do tipo.
- FTP: sem editor na aba (dois cliques baixam o arquivo) e sem passagem por proxy ou salto.
- VNC: a senha guardada no cofre é entregue à aba no momento da conexão, porque a resposta ao desafio do servidor é calculada ali. Servidores que exigem TLS com certificado (VeNCrypt X509) não são aceitos.
- Mosh e XDMCP dependem de programas instalados à parte (cliente Mosh; servidor X).
- O realce do terminal reavalia só o que está na tela; palavras partidas pela quebra de linha não são reconhecidas.
- Macros não têm tecla de atalho própria.
- Não há gerador de cópias personalizadas (o "Customizer" do MobaXterm).
- O proxy por sessão não envia usuário e senha: proxies que exigem autenticação são recusados com aviso.
- "Aceitar algoritmos antigos" não inclui `diffie-hellman-group1-sha1` nem chave de host DSA (`ssh-dss`): a biblioteca de criptografia do Electron (BoringSSL) não tem o grupo de 1024 bits nem confere assinaturas DSA. Equipamentos que só oferecem um desses dois não conectam.
- Restricted Admin e Remote Credential Guard dependem do servidor e da conta; o mtsl só passa a opção ao `mstsc`.
- O login automático do Telnet reconhece pedidos terminados em `login:`, `username:`, `usuário:`, `password:` ou `senha:`. Telnet não tem criptografia: a senha trafega em claro na rede, como em qualquer cliente Telnet.
- Banco de dados: a conexão é direta, sem proxy nem salto; para um banco em rede interna, crie um túnel local e aponte a sessão para `127.0.0.1`. O SQLite é carregado inteiro na memória.
- Cliente de API: HTTP/1.1 (sem HTTP/2 e HTTP/3); sem WebSocket, gRPC, roteiros antes ou depois da requisição, OAuth 2.0 com login no navegador e certificado de cliente (mTLS). Respostas acima de 50 MB são cortadas. Proxy só HTTP (CONNECT).
- Windows Hello está em validação: o roteiro foi revisto, mas não foi testado num computador com o Hello configurado.
