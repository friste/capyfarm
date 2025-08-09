(function () {
  const BANNER_ID = "request-mod-banner-shadow";

  if (document.getElementById(BANNER_ID)) return;

  const host = document.createElement("div");
  host.id = BANNER_ID;
  host.style.cssText = `
    all: initial;
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    width: auto; 
    z-index: 2147483647;
    `;
  document.documentElement.appendChild(host);

  const shadow = host.attachShadow({ mode: "open" });

  const banner = document.createElement("div");
  banner.innerHTML = `
    <span class="msg">capyfarm override is being used ₍ᐢ-(ｪ)-ᐢ₎ </span>
  `;

  const style = document.createElement("style");
  style.textContent = `
    :host {
      all: initial;
      box-sizing: border-box;
    }
    div {
      background: yellow;
      color: black;
      padding: 8px 12px;
      font-weight: bold;
      font-family: Arial, sans-serif;
      font-size: 14px;
      line-height: 1.2;
      position: relative;
      box-sizing: border-box;

      display: flex;
      align-items: center;
      justify-content: center;
    }
    .msg {
      flex: 1;
      text-align: left;
    }
    button {
      position: absolute;
      right: 8px;
      top: 6px;
      background: transparent;
      border: none;
      font-size: 16px;
      font-weight: bold;
      cursor: pointer;
      line-height: 1;
    }
  `;

  shadow.appendChild(style);
  shadow.appendChild(banner);
})();
