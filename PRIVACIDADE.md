# Aviso de privacidade

Última atualização: 3 de dezembro de 2026.

Este aviso explica como o **site do mtsl** (tsleite.github.io/mtsl) e o **programa mtsl** tratam dados pessoais, de acordo com a Lei Geral de Proteção de Dados Pessoais ([Lei nº 13.709/2018, LGPD](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm)).

**Responsável:** Tiago Silva Leite, pessoa física, autor do mtsl. **Contato:** contato.tsl@pm.me

## Resumo

- O site não usa cookies, rastreadores, formulários, analytics nem recursos de outros endereços.
- O programa não tem conta, telemetria, servidor próprio nem verificação de atualização.
- Tudo o que você cadastra no programa fica no seu computador. Senhas e tokens ficam cifrados.
- A avaliação e a licença são conferidas no próprio computador, sem contato com servidor nenhum.
- Sincronização, backup na nuvem, conferência de vazamentos e compartilhamento com a equipe são opcionais e só acontecem quando você liga.

## 1. O site

O site é estático: HTML, CSS, um script e imagens, todos servidos do mesmo endereço. Uma política de conteúdo no próprio site bloqueia o carregamento de qualquer coisa vinda de fora.

O autor do mtsl **não coleta** nenhum dado de quem visita o site.

**Hospedagem.** O site é hospedado pelo GitHub Pages, um serviço do GitHub, Inc. Como em qualquer servidor web, o GitHub recebe dados técnicos da visita, como o endereço IP, e os trata segundo a política dele. Veja a [Declaração de Privacidade do GitHub](https://docs.github.com/pt/site-policy/privacy-policies/github-general-privacy-statement) e a seção sobre coleta de dados em [Sobre o GitHub Pages](https://docs.github.com/pt/pages/getting-started-with-github-pages/about-github-pages). O autor do mtsl não tem acesso a esses registros.

**Downloads.** Os instaladores ficam nas Releases deste repositório, também no GitHub, sob a mesma política.

## 2. O programa

| Dado | Onde fica | Sai do seu computador? |
|---|---|---|
| Sessões, pastas, macros, túneis, preferências | Arquivo `mtsl-data.json`, na pasta de dados do programa | Não |
| Senhas, tokens, chaves de API, variáveis secretas | O mesmo arquivo, **cifrados** (Argon2id + AES-256-GCM) | Não |
| Itens do gerenciador de senhas (logins, notas, cartões, identidades) | O mesmo arquivo, **cifrados**, cada item com a própria chave; nomes de cofres e categorias também | Só se você ligar a sincronização ou liberar um cofre para a equipe |
| Identidade na organização (nome que você escolhe e chaves) | O mesmo arquivo; as chaves privadas ficam cifradas pelo cofre | Só a parte pública, quando você envia o seu código de identidade |
| Histórico de SQL e de requisições de API | O mesmo arquivo; dá para desligar em Ajustes | Não |
| Registro de auditoria (sem senhas e sem o que você digita) | Arquivo `mtsl-auditoria.log` | Não |
| Gravações de terminal | Só quando você liga "Gravar", na pasta que você escolhe | Não |
| Registros da avaliação e da licença | Pastas do usuário e do sistema e, no Windows, o registro | Não |

O programa só se conecta aos servidores, bancos e APIs que **você** cadastra.

**Backup na nuvem (opcional).** Se você ligar o backup direto na conta Google Drive ou OneDrive, o programa envia para a **sua** conta um arquivo que já sai cifrado do seu computador. Esse tráfego acontece entre você e o Google ou a Microsoft, sob a política de privacidade de cada um. O autor do mtsl não recebe esse arquivo nem a chave dele.

**Avaliação e licença.** Para contar os 30 dias e conferir a chave, o programa grava no próprio computador a data do primeiro uso e um código calculado a partir do identificador da máquina. Esses registros não contêm dados pessoais nem o que você guarda no programa, não são enviados a lugar nenhum e podem permanecer depois da desinstalação, como descreve a [licença](LICENSE). A chave de licença traz o nome do titular, a validade e, se for o caso, o código do computador; ela é conferida sem internet.

**Sincronização de senhas (opcional).** Se você ligar a sincronização do gerenciador de senhas, o programa grava o arquivo `mtsl-senhas.mtslsync`, já cifrado no seu computador, na **sua** conta Google Drive ou OneDrive ou numa pasta que o seu serviço de nuvem sincroniza. O provedor guarda bytes que não consegue ler. O autor do mtsl não recebe esse arquivo nem a senha de sincronização.

**Conferência de vazamentos (opcional).** No monitor de segurança, o botão "Conferir agora" consulta o serviço [Have I Been Pwned](https://haveibeenpwned.com/Passwords) por k-anonimato: só os 5 primeiros caracteres do SHA-1 de cada senha saem do computador, e a senha nunca sai. O serviço recebe o seu endereço IP, como qualquer site, e o trata segundo a política dele. Sem o clique, essa consulta não acontece.

**Organização (opcional).** Quando o dono de uma organização libera cofres, pastas de sessões ou coleções de API para a equipe, o programa grava um arquivo cifrado na pasta compartilhada que o dono escolheu. Esse arquivo leva o nome e a parte pública da identidade de cada pessoa incluída, e a chave de cada recurso vai só para quem tem permissão. Quem administra essa pasta (o serviço de nuvem ou a rede da empresa) guarda o arquivo cifrado. O autor do mtsl não tem acesso a ele.

**Importação.** Quando você importa sessões de outros programas (MobaXterm, PuTTY, KiTTY, mRemoteNG, coleções do Postman ou do Insomnia e outros), o mtsl lê os arquivos no seu computador e **não traz senhas** guardadas neles. A importação para o gerenciador de senhas (CSV do navegador ou arquivo do Bitwarden) é o caso em que as senhas vêm junto: elas são cifradas ao entrar, e o arquivo de origem, que está em texto, deve ser apagado por você.

**Dados de terceiros.** Se você guardar no mtsl dados pessoais de outras pessoas, como usuários de servidores ou bancos de clientes, você é quem decide sobre esse tratamento. O programa só oferece a guarda local e cifrada.

## 3. Contato por e-mail e pedido de licença

Se você escrever para contato.tsl@pm.me, seu endereço e sua mensagem serão usados **somente** para responder. Não entram em listas e não são compartilhados. Base legal: atendimento a pedido do titular (art. 7º, V, da LGPD).

Ao pedir a versão completa, você informa o nome do titular da licença e, se quiser a chave presa a uma máquina, o código do computador mostrado em Ajuda → Licença. Esses dados são usados para emitir a chave e ficam no registro de licenças emitidas do autor, para atender a renovações e ao cancelamento previsto na licença. Base legal: execução de contrato a pedido do titular (art. 7º, V, da LGPD).

## 4. Seus direitos

Pelo art. 18 da LGPD, você pode pedir confirmação de tratamento, acesso, correção, eliminação e informações sobre compartilhamento dos seus dados. Como o autor do mtsl não coleta dados do site nem do programa, normalmente não haverá dados a seu respeito, salvo e-mails que você tenha enviado e, se você tiver uma licença, os dados usados para emiti-la. Para qualquer pedido, escreva para contato.tsl@pm.me.

## 5. Mudanças

Se este aviso mudar, a nova versão será publicada aqui, com a data atualizada. O histórico fica registrado neste repositório.
