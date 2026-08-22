(() => {
  "use strict";

  const Paywall = {
    STORAGE_KEY: "_qingchuan_neighbors_support",
    SESSION_KEY: "_qingchuan_neighbors_session",
    COOKIE_KEY: "_qingchuan_pay_flag",

    hasPaid() {
      return !!(localStorage.getItem(this.STORAGE_KEY) || sessionStorage.getItem(this.SESSION_KEY) || this._getCookie(this.COOKIE_KEY));
    },

    markPaid() {
      const token = this._generateToken();
      localStorage.setItem(this.STORAGE_KEY, token);
      sessionStorage.setItem(this.SESSION_KEY, token);
      this._setCookie(this.COOKIE_KEY, token, 365);
    },

    _generateToken() {
      const stamp = Date.now();
      const random = Math.random().toString(36).slice(2, 10);
      return btoa(`${stamp}_${random}_abc_studio`);
    },

    _setCookie(name, value, days) {
      const date = new Date(Date.now() + days * 86400000);
      document.cookie = `${name}=${value};expires=${date.toUTCString()};path=/;SameSite=Lax`;
    },

    _getCookie(name) {
      const prefix = `${name}=`;
      const item = document.cookie.split(";").map(v => v.trim()).find(v => v.startsWith(prefix));
      return item ? item.slice(prefix.length) : "";
    },

    show(config = {}) {
      if (this.hasPaid()) return;
      let overlay = document.getElementById("paywall-overlay");
      if (!overlay) {
        overlay = this._createOverlay(config);
      } else {
        overlay.hidden = false;
      }
      document.body.classList.add("paywall-open");
      requestAnimationFrame(() => requestAnimationFrame(() => overlay.classList.add("paywall-show")));
      overlay.querySelector(".paywall-close")?.focus();
    },

    hide() {
      const overlay = document.getElementById("paywall-overlay");
      if (!overlay || overlay.hidden) return;
      overlay.classList.remove("paywall-show");
      overlay.classList.add("paywall-closing");
      document.body.classList.remove("paywall-open");
      setTimeout(() => {
        overlay.hidden = true;
        overlay.classList.remove("paywall-closing");
      }, 260);
    },

    _onSupport() {
      this.markPaid();
      this.hide();
      this._showThanks();
    },

    _showThanks() {
      document.querySelector(".paywall-toast")?.remove();
      const toast = document.createElement("div");
      toast.className = "paywall-toast";
      toast.setAttribute("role", "status");
      toast.textContent = "感谢你的支持！青川的旧服务器又能多亮一个凌晨。";
      document.body.appendChild(toast);
      setTimeout(() => toast.classList.add("show"), 30);
      setTimeout(() => {
        toast.classList.remove("show");
        setTimeout(() => toast.remove(), 300);
      }, 3000);
    },

    _createOverlay(config) {
      const cfg = Object.assign({
        qrCode: "assets/images/paycode.png",
        price: "1元",
        title: "支持《青川邻人网》",
        studio: "abc studio"
      }, config);
      const overlay = document.createElement("div");
      overlay.id = "paywall-overlay";
      overlay.className = "paywall-overlay";
      overlay.setAttribute("role", "dialog");
      overlay.setAttribute("aria-modal", "true");
      overlay.setAttribute("aria-labelledby", "paywall-title");
      overlay.innerHTML = `
        <section class="paywall-card">
          <div class="paywall-windowbar">
            <span>青川邻人网 - 自愿支持</span>
            <button class="paywall-close" type="button" title="关闭" aria-label="关闭支持窗口">×</button>
          </div>
          <div class="paywall-card-inner">
            <header class="paywall-header">
              <div class="paywall-title-row"><span>♡</span><strong id="paywall-title">${cfg.title}</strong><span>♡</span></div>
              <div class="paywall-subtitle">${cfg.price} 自愿支持 · 不影响完整游玩</div>
            </header>
            <div class="paywall-body">
              <div class="paywall-qr-wrapper"><img src="${cfg.qrCode}" alt="支付宝收款码" class="paywall-qr-img"></div>
              <div class="paywall-qr-tip">请使用 <b>支付宝</b> 扫码自愿支持 ${cfg.price}</div>
              <div class="paywall-message">
                <p class="paywall-msg-warm">你好，我是 ${cfg.studio} 的独立开发者。</p>
                <p>制作这个伪论坛解谜花了很多个夜晚。旧帖的时间、人物口吻、删除缓存和每条误导信息，都经过反复调整。</p>
                <p>如果这次调查让你感到了一点不安或回味，愿意支持 <b>${cfg.price}</b>，会成为我继续制作网页解谜作品的动力。</p>
                <p class="paywall-msg-cute">1块钱买不到一杯奶茶，但能让青川论坛的服务器再撑过一个凌晨 03:17。</p>
                <p>后续还会继续创作普通人视角的悬疑与恐怖网页游戏。感谢每一位愿意支持的玩家。</p>
              </div>
            </div>
            <footer class="paywall-footer">
              <div class="paywall-hint">这是自愿支持，不付款也能继续游玩全部流程。完成扫码后，请点击“已完成支持”。</div>
              <div class="paywall-btns">
                <button class="paywall-btn paywall-btn-support" type="button">已完成支持 ♡</button>
                <button class="paywall-btn paywall-btn-later" type="button">下次一定</button>
              </div>
              <div class="paywall-studio">${cfg.studio}</div>
            </footer>
          </div>
        </section>`;
      overlay.querySelector(".paywall-close").addEventListener("click", () => this.hide());
      overlay.querySelector(".paywall-btn-later").addEventListener("click", () => this.hide());
      overlay.querySelector(".paywall-btn-support").addEventListener("click", () => this._onSupport());
      overlay.addEventListener("click", event => { if (event.target === overlay) this.hide(); });
      overlay.addEventListener("keydown", event => { if (event.key === "Escape") this.hide(); });
      document.body.appendChild(overlay);
      return overlay;
    }
  };

  window.Paywall = Paywall;
})();
