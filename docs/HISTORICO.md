# mtsl: novidades

O que há de novo no mtsl 0.29.0, do mais recente para o mais antigo, na ordem em que aparece em Ajuda → Novidades. O resumo do projeto está no [README](README.md).

## Auditoria em primeiro plano

- **Tela de auditoria** (botão na barra): linha do tempo de quem fez o quê, filtros por área, pessoa, gravidade e texto, selo de integridade e exportação.
- **Barra de ferramentas** com botões novos: Buscar senha, Chaves SSH, Portas, Organização, Auditoria, Backup, Licença e Ajustes.
- **Emitir licença** virou um assistente em 4 etapas (uso do autor), e Ajuda → Sobre mostra a situação da licença.

## Segurança em memória

- A chave do cofre não fica mais inteira e parada na memória, e as senhas são decifradas só no instante do uso: nada fica aberto em cache.
- Opção nova em Cofre → Segurança para trancar o cofre ao minimizar a janela.

## Licença: avaliação, modo gratuito e versão completa

- **Avaliação:** 30 dias com tudo liberado, uma vez por computador.
- **Modo gratuito:** depois da avaliação, até 15 sessões de um único tipo (por exemplo, só SSH ou só RDP), o cofre com senha mestra, e os seus dados sempre acessíveis para ver, copiar, exportar e fazer backup.
- **Versão completa:** ativada por chave de licença em Ajuda → Licença, sem precisar de internet.

## Organização e acessos

- **Perfis com restrição real entre computadores** (menu Cofre). Cada pessoa tem uma identidade com chaves próprias; o dono libera cofres por perfil numa matriz e define a validade de cada acesso. A chave de cada cofre só vai para quem tem permissão.
- Leitura não grava, cada alteração é assinada e tirar um acesso troca a chave.
- **No programa inteiro:** além dos cofres de senhas, os perfis liberam pastas de sessões e coleções de API (com as senhas e os tokens), cada uma com chave própria.
- O perfil também pode bloquear recursos do programa (Cliente de API, Túneis, Bancos de dados, Pacotes, Backup e exportação) no computador de quem o recebe.

## Senhas

- **Gerenciador de senhas** (Ctrl+Shift+S): cofres, logins, notas, cartões e identidades, código de 2 fatores, monitor de segurança e sincronização cifrada por pasta de nuvem. Cada item tem chave própria (AES-256-GCM), sob a senha mestra com Argon2id.
- **Busca rápida** (Ctrl+Shift+Espaço): uma janela por cima de tudo, de qualquer aba, que acha o item por parte do nome, usuário, site, categoria ou cofre, tolera letra faltando e copia a senha, o usuário ou o código de 2 fatores pelo teclado.
- **Subcofres** em até 4 níveis, "Esvaziar este cofre" e "Excluir tudo" sempre com a palavra de confirmação e a identidade, e categorização automática por nome e endereço.
- **Lixeira com prazo** (7, 15 ou 30 dias), botões de cópia rápida, aba com cor própria e provedores de nuvem em cartões.
- **Categorias** com cor e ícone, colunas que você arrasta, confirmação por Windows Hello ou senha mestra antes de mostrar segredos, e sincronização direto na conta Google Drive ou OneDrive.
- **Interface em inglês, espanhol, francês, alemão e italiano**, seguindo o idioma do sistema (menus, barras e a tela de Senhas).
- Atalho do sistema para abrir o mtsl (Ajustes → Preferências).
- Correção: a limpeza automática da área de transferência agora funciona de fato.

## Cliente de API

- **Coleções em cartões**, com cor, categoria (Produção, Homologação, Parceiros...), origem da importação, métodos e servidor. A lista pode ser vista por coleção, categoria, servidor ou método, e dá para fixar coleções no topo.
- **Importar tudo do Postman:** assistente em três passos que traz coleções, ambientes e variáveis globais de uma vez, do pacote .zip do "Export Data", da pasta descompactada ou de vários arquivos. Testes simples viram Verificações e Capturas; variáveis com cara de segredo vão para o cofre. Roteiros do Postman nunca são executados.

## Pacote fechado e integridade

- **Pacote fechado.** O código próprio do mtsl passa a ir juntado em dois arquivos e ofuscado (nomes trocados, textos codificados, sem comentários), dentro de um arquivo único `app.asar`. Antes, a pasta do programa trazia todo o código legível, com comentários.
- **Integridade.** O executável só carrega o aplicativo a partir do `app.asar` e confere o arquivo contra uma impressão digital gravada nele mesmo (travas `OnlyLoadAppFromAsar` e `EnableEmbeddedAsarIntegrityValidation` do Electron). Um `app.asar` trocado ou alterado impede o programa de abrir.
- **Pacote mais enxuto.** Saem do pacote o README, a documentação interna e os fontes, tipos e manuais das bibliotecas (os avisos de licença ficam).
- **Auditoria de segredos.** O código foi revisto atrás de chaves, sementes e atalhos de depuração: não há nenhum.
- **Testes.** As três suítes da janela (33, 27 e 19 passos) passam também contra o código ofuscado. Não testado: o programa no Windows e a recusa de um `app.asar` alterado.
