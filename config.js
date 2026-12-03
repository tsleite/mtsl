/* Único arquivo a editar a cada versão publicada.
   Enquanto "url" estiver vazio, o site mostra "Disponível em breve" no lugar do botão.
   Use endereços https (por exemplo, os arquivos de uma Release do GitHub). */
window.MTSL_SITE = {
  versao: '0.29.0',
  instalador: {
    url: 'https://github.com/tsleite/mtsl/releases/download/v0.29.0/mtsl-0.29.0-instalador.exe',
    arquivo: 'mtsl-0.29.0-instalador.exe',
    tamanho: '112 MB',
    sha256: 'cf17d787426077539b8547d781590777b91d6bb6f541d474c27c40860734bc06',
  },
  portatil: {
    url: 'https://github.com/tsleite/mtsl/releases/download/v0.29.0/mtsl-0.29.0-portatil.exe',
    arquivo: 'mtsl-0.29.0-portatil.exe',
    tamanho: '112 MB',
    sha256: 'ac2617b5fb2143747ef2b41b9f51806d387e968f1df15aaa614f903c22a06c36',
  },
  codigoFonte: '',          // endereço do repositório, se o código for público
  contato: 'contato.tsl@pm.me',
  licenca: 'Licença do mtsl',   // assunto do e-mail de pedido da versão completa
};
