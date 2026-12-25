/* ---------------------------------------------------------------------
 * ÍCONES (Lucide, licença ISC)
 * ---------------------------------------------------------------------
 * O código continua escrevendo '🔊 Geral'; quem desenha é o CSS. Assim o
 * ícone é igual em todo Windows, pega a cor do texto e o textContent não
 * muda (os testes e a tela cheia do app procuram por ele).
 *   el.ico = '🔊 Geral'   em vez de   el.textContent = '🔊 Geral'
 * ------------------------------------------------------------------ */
(function(){
  const NOMES = {"🎙": "mic", "🔇": "volume-x", "🔕": "headphone-off", "🎧": "headphones", "🔊": "volume-2", "📞": "phone", "➕": "plus", "💬": "message-circle", "🚫": "ban", "🎮": "gamepad-2", "⏳": "hourglass", "✕": "x", "✓": "check", "✅": "circle-check", "⚠": "triangle-alert", "❌": "circle-x", "🔄": "refresh-cw", "🔁": "refresh-cw", "⟳": "refresh-cw", "📋": "clipboard", "✏": "pencil", "📁": "folder", "🗑": "trash-2", "⬆": "arrow-up", "⬇": "arrow-down", "👥": "users", "🔑": "key-round", "🚪": "log-out", "🏠": "house", "🕘": "history", "⚙": "settings", "⏻": "phone-off", "➤": "send-horizontal", "👤": "user", "🖥": "monitor", "⌨": "keyboard", "🪟": "app-window", "▶": "play", "⋯": "ellipsis", "🔗": "link", "🩺": "activity", "🔬": "scan-search", "📈": "chart-line", "⛶": "maximize", "🗗": "picture-in-picture-2", "⏹": "square", "🌊": "waves", "🔍": "search", "🛟": "life-buoy", "👁": "eye", "🙈": "eye-off"};
  const ACHA = new RegExp('(' + Object.keys(NOMES).join('|') + ')\\uFE0F?', 'u');
  Object.defineProperty(Element.prototype, 'ico', { configurable: true, set(txt){
    txt = String(txt == null ? '' : txt);
    if (this.__ico === txt && this.textContent === txt) return;   // nada mudou: não mexe na página
    this.__ico = txt; this.textContent = '';
    txt.replace(/\uFE0F/gu, '').split(ACHA).forEach((p) => {
      if (!p) return;
      if (!NOMES[p]) { this.append(p); return; }
      const i = document.createElement('i'); i.className = 'ic ic-' + NOMES[p]; i.setAttribute('aria-hidden', 'true'); i.textContent = p;
      this.append(i);
    });
  } });
})();
