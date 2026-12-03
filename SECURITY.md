# Segurança

## Como relatar uma falha

Achou uma vulnerabilidade no mtsl (programa, instalador ou site)? Escreva para **contato.tsl@pm.me**, com o assunto "Segurança mtsl".

- **Não abra uma issue pública** com os detalhes antes da correção.
- Conte a versão, o passo a passo para reproduzir e o impacto que você enxerga.
- Não inclua senhas, tokens ou dados reais de servidores. Use dados de teste.

A resposta inicial vem em até 7 dias. Quando houver correção, ela sai numa versão nova, e o relato é creditado, se você quiser.

## Versões cobertas

Só a versão mais recente, publicada em [Releases](https://github.com/tsleite/mtsl/releases/latest), recebe correções.

## Como conferir o que você baixou

Cada Release traz o SHA-256 dos arquivos. Antes de abrir, confira no PowerShell:

```powershell
Get-FileHash .\mtsl-0.29.0-instalador.exe
```

Se o valor não bater com o publicado, não abra o arquivo e avise.

## O que o mtsl já faz

- Cofre de senhas com Argon2id (64 MiB, 3 passagens, 4 vias) e AES-256-GCM, com cada segredo amarrado ao seu lugar.
- Interface isolada (`contextIsolation`, `sandbox`, sem Node.js na interface) e política de conteúdo restrita.
- Executável com as travas do Electron: não roda como Node.js, ignora `NODE_OPTIONS` e recusa depuração remota.
- Gerenciador de senhas com chave própria por item e por cofre; nomes de cofres e categorias também são cifrados.
- A chave do cofre não fica inteira e parada na memória, e cada senha é decifrada só no instante do uso.
- Organização: a chave de cada cofre é entregue só a quem tem permissão (X25519 + AES-256-GCM), cada alteração é assinada (Ed25519) e tirar um acesso troca a chave.
- Licença conferida no próprio computador, por assinatura Ed25519, sem contato com servidor.
- Conferência da chave do servidor SSH na primeira conexão e a cada reconexão.
- Registro de auditoria em que cada linha leva o SHA-256 da anterior, com tela própria para conferir a integridade.
- Pacote fechado: código próprio ofuscado dentro de um arquivo único (`app.asar`), que o executável confere contra uma impressão digital gravada nele mesmo antes de abrir.
- Nenhuma chave privada, semente ou senha embutida no programa: ele traz só a chave pública que confere as licenças, e a proteção do cofre depende só da senha mestra.

## O que ele não promete

- Enquanto o cofre está aberto, as senhas em uso passam pela memória do processo. Outro programa rodando com a sua conta e privilégio de depuração poderia lê-las. Trancar o cofre apaga a chave da memória.
- Tirar o acesso de uma pessoa da organização não apaga à distância o que ela já copiou. Troque as senhas mais sensíveis.
- Nomes, hosts e usuários das sessões ficam legíveis no arquivo de dados. Para proteger o disco inteiro, use a criptografia do sistema (BitLocker no Windows).

Detalhes em [docs/README.md](docs/README.md#9-segurança).
