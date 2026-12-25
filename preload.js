/* Ponte mínima e segura entre as páginas e o processo principal.
   contextIsolation está ligado (é o certo, por segurança) — nada além do
   que é explicitamente exposto aqui chega até a página. Este mesmo
   preload serve três páginas diferentes; cada uma só usa a parte dela:
     - home.html              → bigasHome
     - o site, dentro da call → bigasApp
     - seletor-de-tela.html   → bigasSeletor */
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('bigasHome', {
  // call
  iniciarCall:   (nick, comQuem)       => ipcRenderer.invoke('call:iniciar', nick, comQuem),
  entrarComLink: (link, nick, comQuem) => ipcRenderer.invoke('call:entrar', link, nick, comQuem),
  sairDaCall:    ()  => ipcRenderer.send('call:sair'),
  mic:           ()  => ipcRenderer.send('call:mic'),
  surdo:         ()  => ipcRenderer.send('call:surdo'),
  aoMudarCall:      (funcao) => { ipcRenderer.on('call:estado', (_ev, dados) => funcao(dados)); },
  aoMudarControles: (funcao) => { ipcRenderer.on('call:controles', (_ev, dados) => funcao(dados)); },
  aoMedirPlaca:     (funcao) => { ipcRenderer.on('call:gpu', (_ev, dados) => funcao(dados)); },
  aoMudarRede:      (funcao) => { ipcRenderer.on('call:rede', (_ev, dados) => funcao(dados)); },
  aoMudarGente:     (funcao) => { ipcRenderer.on('call:gente', (_ev, dados) => funcao(dados)); },
  aoMudarJogo:      (funcao) => { ipcRenderer.on('jogo', (_ev, dados) => funcao(dados)); },
  aoPararSomDoApp:  (funcao) => { ipcRenderer.on('call:somDoApp', (_ev, dados) => funcao(dados)); },
  diagnostico:      (daCasa) => ipcRenderer.invoke('diagnostico:gerar', daCasa),
  // o token da conta, pro porteiro do servidor de tela (o main pede quando o dele envelhece)
  tokenSfu:         (t)      => ipcRenderer.send('sfu:token', String(t || '')),
  aoPedirToken:     (funcao) => { ipcRenderer.on('sfu:token?', () => funcao()); },
  palcoMudou:    (rect) => ipcRenderer.send('palco:rect', rect),

  // avisos pro sistema
  tocar:     (ligado, quem)    => ipcRenderer.send('tocar', !!ligado, String(quem || '')),
  notificar: (titulo, texto)   => ipcRenderer.send('notificar', String(titulo || ''), String(texto || '')),

  // app
  versao:       ()         => ipcRenderer.invoke('app:versao'),
  versaoDaCall: ()         => ipcRenderer.invoke('call:versao'),
  aoMudarVersaoDaCall: (funcao) => { ipcRenderer.on('call:versao', (_ev, v) => funcao(v)); },
  configLer:    ()         => ipcRenderer.invoke('config:ler'),
  configMudar:  (mudancas) => ipcRenderer.invoke('config:mudar', mudancas),
  jogosJanela:  (ligar)    => ipcRenderer.invoke('windows:jogosJanela', ligar),
  viewVisivel:  (visivel)  => ipcRenderer.send('view:visivel', !!visivel),
  reaplicar:    ()         => ipcRenderer.send('call:reaplicar'),
  verificarAtualizacao: () => ipcRenderer.send('atualizar:verificar'),
  instalarAtualizacao:  () => ipcRenderer.send('atualizar:instalar'),
  aoMudarEstadoAtualizacao: (funcao) => {
    ipcRenderer.on('atualizar:estado', (_ev, dados) => funcao(dados));
  },
});

contextBridge.exposeInMainWorld('bigasApp', {
  sairDaCall: ()  => ipcRenderer.send('call:sair'),
  avisar:     (o) => ipcRenderer.send('call:aviso', String(o || '')),
  // som de UM app: a página pergunta se a captura que acabou de nascer
  // deve usar o som do processo escolhido; o PCM chega por aoReceberSom
  somDoApp:     ()       => ipcRenderer.invoke('call:somDoApp'),
  // o servidor de tela: {url do porteiro, token da conta} ou null (desligado / sem conta)
  sfu:          ()       => ipcRenderer.invoke('call:sfu'),
  aoReceberSom: (funcao) => { ipcRenderer.on('som:pcm', (_ev, bytes) => funcao(bytes)); },
});

contextBridge.exposeInMainWorld('bigasSobreposicao', {
  aoReceberGente: (funcao) => { ipcRenderer.on('sobreposicao:gente', (_ev, gente) => funcao(gente)); },
});

contextBridge.exposeInMainWorld('bigasSeletor', {
  aoReceberFontes: (funcao) => {
    ipcRenderer.on('seletor-de-tela:fontes', (_ev, lista) => funcao(lista));
  },
  escolher: (escolha) => ipcRenderer.send('seletor-de-tela:escolheu', escolha),
});
