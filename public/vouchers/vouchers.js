// rota alvo
const TARGET_ROUTE = "#/home/profile/vouchers";
const HTML_VOUCHERS = `
<h1>🎟️ Vouchers Custom</h1>
<p>UI 100% HTML / JS</p>
<button id="btn-voltar" onclick="voltarParaPerfil()">⬅ Voltar</button>
`;

// =============================
// OBSERVA MUDANÇA DE ROTA
// =============================
let lastHashVouchers = location.hash;

setInterval(() => {
  if (location.hash !== lastHashVouchers) {
    lastHashVouchers = location.hash;
    onRouteChange(location.hash);
  }
}, 200);

// =============================
// QUANDO MUDA A ROTA
// =============================
function onRouteChange(hash) {
  console.log("[Inject] rota:", hash);

  if (hash === TARGET_ROUTE) {
    openVouchers();
  }
}

// =============================
// VOLTAR PARA ANTERIOR
// =============================
function voltarParaPerfil() {
  history.back();
  closeVouchers();
}

window.openVouchers = function () {
  if (document.getElementById("voucher-overlay")) return;

  /* CSS INJETADO (SEU CSS) */
  const style = document.createElement("style");
  style.id = "voucher-style";
  style.innerHTML = `
      * { box-sizing: border-box; font-family: Arial; }

      body {
        margin: 0;
        background: #000;
        display: flex;
        justify-content: center;
        align-items: center;
        height: 100vh;
      }

      #voucher-overlay {
        position: fixed;
        inset: 0;
        background: rgba(0,0,0,.8);
        z-index: 999999;
        display: flex;
        justify-content: center;
        align-items: center;
      }

      .device {
        width: 402px;
        height: 812px;
        background: linear-gradient(#0c0c0e, #000);
        color: #fff;
        position: relative;
        overflow: hidden;
      }

      .top {
        position: sticky;
        top: 0;
        z-index: 10;
        background: #0c0c0e;
        border-bottom: 1px solid #1c1c1e;
      }

      .header {
        padding: 16px;
        display: flex;
        align-items: center;
        gap: 12px;
      }

      .back {
        color: #fbc02d;
        font-weight: 500;
        cursor: pointer;
      }

      .title {
        font-size: 18px;
        font-weight: 600;
        flex: 1;
        text-align: center;
        margin-right: 70px;
      }

      .search {
        padding: 0 16px 12px;
      }

      .search input {
        width: 100%;
        padding: 10px 14px;
        border-radius: 10px;
        border: none;
        background: #2c2c2e;
        color: #fff;
        font-size: 14px;
      }

      .search input::placeholder {
        color: #9b9b9b;
      }

      .list {
        height: calc(812px - 120px);
        overflow-y: auto;
        padding: 0 8px;
      }

      .item {
        display: flex;
        align-items: center;
        padding: 12px 8px;
        border-bottom: 1px solid #1c1c1e;
        cursor: pointer;
      }

      .icon {
        width: 30px;
        height: 30px;
        border-radius: 25%;
        background-size: cover;
        background-position: center;
        margin-right: 12px;
        flex-shrink: 0;
      }

      .content { flex: 1; }

      .name {
        font-size: 15px;
        font-weight: 500;
        margin-bottom: -2px;
      }

      .date {
        font-size: 12px;
        color: #9b9b9b;
      }

      .right {
        display: flex;
        align-items: center;
        gap: 8px;
      }

      .tag {
        font-size: 12px;
        color: #9b9b9b;
        font-weight: 700;
      }

      .arrow {
        color: #6e6e73;
        font-size: 18px;
      }
    `;
  document.head.appendChild(style);

  /* HTML */
  const overlay = document.createElement("div");
  overlay.id = "voucher-overlay";
  overlay.innerHTML = `
      <div class="device">
        <div class="top">
          <div class="header">
            <div class="back" onclick="voltarParaPerfil()"><</div>
            <div class="back" onclick="voltarParaPerfil()">Voltar</div>
            <div class="title">Vouchers</div>
          </div>
          <div class="search">
            <input id="voucher-search" placeholder="Buscar">
          </div>
        </div>
        <div class="list" id="voucher-list"></div>
      </div>
    `;
  document.body.appendChild(overlay);

  overlay.querySelector(".back").onclick = closeVouchers;

  renderVouchers(vouchers);

  document.getElementById("voucher-search").addEventListener("input", (e) => {
    const value = e.target.value.toLowerCase();
    renderVouchers(
      vouchers.filter((v) => v.name.toLowerCase().includes(value)),
    );
  });
};

window.closeVouchers = function () {
  document.getElementById("voucher-overlay")?.remove();
  document.getElementById("voucher-style")?.remove();
};

function renderVouchers(data) {
  const list = document.getElementById("voucher-list");
  list.innerHTML = "";

  data.forEach((v) => {
    const item = document.createElement("div");
    item.className = "item";
    item.onclick = () => {
      if(v.disponivel === false){
        abrirModal();
        return;
      }
      
      closeVouchers();
      window.location.href = v.url;
    };
    item.innerHTML = `
        <div class="icon" style="background-image:url('${v.image}')"></div>
        <div class="content">
          <div class="name">${v.name}</div>
          <div class="date">${v.date}</div>
        </div>
        <div class="right">
          ${v.reserva ? `<div class="tag">Reserva</div>` : ""}
          <div class="arrow">›</div>
        </div>
      `;
    list.appendChild(item);
  });
}