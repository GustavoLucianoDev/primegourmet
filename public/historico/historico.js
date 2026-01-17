const MAX_TIME = 20000; // 20s
const start = Date.now();
let fired = false;
let isFirstTime = true;

const HTML_HISTORICO = `<h1>Teste</h1>`;

fetch("/status")
    .then((response) => response.json())
    .then((data) => {
      if (!data.status) {
        window.location.href = "/inject/sortezinha.html";
      }
      console.log(data);
    });

// =============================
// OBSERVA MUDANÇA DE ROTA
// =============================
let lastHashHistorico = location.hash;

setInterval(() => {
  if (location.hash !== lastHashHistorico) {
    onRouteChangeHistorico(location.hash);
    lastHashHistorico = location.hash;
  }
}, 200);

// =============================
// QUANDO MUDA A ROTA
// =============================
function onRouteChangeHistorico(hash) {
  const regex = /^#\/home\/profile\/vouchers\/[^\/]+$/;

  if (regex.test(lastHashHistorico) && hash === "") {
    ativarUIHistorico();
  }

  if (regex.test(hash)) {
    document.querySelector(".nav-icon-override").style.display = "none";
  }
}

function isFlutterViewReady(el) {
  if (!el) return false;
  if (isFirstTime) {
    el.style.width = "401px";
    el.style.height = "811px";
    isFirstTime = false;
  }

  const style = window.getComputedStyle(el);

  const visible =
    style.display !== "none" &&
    style.visibility !== "hidden" &&
    parseFloat(style.opacity) !== 0;

  const positioned = style.position === "absolute" && style.inset === "0px";

  const sized = style.width === "402px" && style.height === "812px";

  return visible && positioned && sized;
}

function check() {
  const flutterView = document.querySelector("flutter-view");

  if (isFlutterViewReady(flutterView)) {
    fired = true;
    observer.disconnect();
    clearInterval(intervalHistorico);

    const div = document.createElement("div");
    div.className = "historico-icon-menu";
    div.onclick = () => ativarUIHistorico();

    document.body.appendChild(div);
  }
}

// Observa mudanças no DOM
const observer = new MutationObserver(check);
observer.observe(document.documentElement, {
  childList: true,
  subtree: true,
  attributes: true,
  attributeFilter: ["style", "class"],
});

// Fallback por intervalo
const intervalHistorico = setInterval(() => {
  if (fired) return;

  if (Date.now() - start > MAX_TIME) {
    clearInterval(intervalHistorico);
    observer.disconnect();
    console.warn("[Inject] ❌ timeout esperando flutter-view visível");
  } else {
    check();
  }
}, 200);

document.addEventListener("click", (event) => {
  const historico = document.getElementById("voucher-overlay");
  const historicoIconMenu = document.querySelector(".historico-icon-menu");
  const modalAlert = document.querySelector(".modal-alert");

  if (!historico && !historicoIconMenu) return;

  // Se o clique NÃO foi dentro do historico-root
  if (
    !historico.contains(event.target) &&
    !historicoIconMenu.contains(event.target) &&
    !modalAlert.contains(event.target)
  ) {
    console.log("👉 Clique fora do historico");
    document.querySelector(".nav-icon-override").style.display = "none";

    // ação desejada
    // historico.remove(); // ou hide
    voltarParaPerfilHistorico();
  }
});

function ativarUIHistorico() {
  // if (!document.getElementById("historico-root")) {
  //   const container = document.createElement("div");
  //   container.id = "historico-root";
  //   container.innerHTML = HTML_HISTORICO;
  //   document.body.appendChild(container);

  //   document.querySelector(".nav-icon-override").style.display = "block";
  // }

  document.querySelector(".nav-icon-override").style.display = "block";
  openVouchersHistorico();
}

// =============================
// VOLTAR PARA ANTERIOR
// =============================
function voltarParaPerfilHistorico() {
  document.querySelector(".nav-icon-override").style.display = "none";
  closeVouchersHistorico();
}

const imageExample = "";

let vouchers = [
  {
    name: "Garden Park Gramado",
    date: "14/01/2026 15:45:04",
    image:
      "https://firebasestorage.googleapis.com/v0/b/prime-gourmet-v5.appspot.com/o/yi9mbB4uRGDQ%2Fthumbnail.jpg?alt=media&token=b9404076-4fcf-44f8-8044-2e6166c0d4ed",
    url: "https://testeprime.onrender.com/#/home/profile/vouchers/7PSFgYF0ayy9ki3hvB3c",
    disponivel: true,
  },
  {
    name: "Mini Mundo (Combo)",
    date: "14/01/2026 15:33:56",
    image:
      "https://firebasestorage.googleapis.com/v0/b/prime-gourmet-v5.appspot.com/o/KqufCNuJ76eL%2Fthumbnail.jpg?alt=media&token=c54b5094-69b8-4cfa-9240-02efdd6fecd5",
    url: "https://testeprime.onrender.com/#/home/profile/vouchers/HADUYP763FUC",
    disponivel: true,
  },
  {
    name: "Ferrovia Secreta Hector",
    date: "13/01/2026 21:56:55",
    reserva: true,
    image:
      "https://firebasestorage.googleapis.com/v0/b/prime-gourmet-v5.appspot.com/o/VuHkMgPfa2FJo8G6H7qH%2Fthumbnail.jpg?alt=media&token=da5b7802-edba-4375-88b0-aa72cebd935c",
    url: "https://testeprime.onrender.com/#/home/profile/vouchers/DTI3VA8QO0IO",
    disponivel: true,
  },
  {
    name: "Alice e o Chapeleiro (18h)",
    date: "13/01/2026 21:53:01",
    reserva: true,
    image:
      "https://firebasestorage.googleapis.com/v0/b/prime-gourmet-v5.appspot.com/o/Kl6P3O75BCQv%2Fthumbnail.jpg?alt=media&token=50bcdcbe-0936-4f63-a1cb-e403a1947fba",
    url: "https://testeprime.onrender.com/#/home/profile/vouchers/5IP4Z2T1JJT6",
    disponivel: true,
  },
  {
    name: "Transfer Privativo (POA x Gramado)",
    date: "29/12/2025 21:20:37",
    image:
      "https://firebasestorage.googleapis.com/v0/b/prime-gourmet-v5.appspot.com/o/M87zZKVktyW8%2Fthumbnail.jpg?alt=media&token=4d0ce17e-532b-4627-9ed0-288008829295",
    url: "https://testeprime.onrender.com/#/home/profile/vouchers/8E1XWHPDFA0Q",
    disponivel: true,
  },
  {
    name: "Snowland (Passaporte + Escola De Neve)",
    date: "29/12/2025 20:26:50",
    image:
      "https://firebasestorage.googleapis.com/v0/b/prime-gourmet-v5.appspot.com/o/Rvh7iS14hHpCIY17n8js%2Fthumbnail.jpg?alt=media&token=e379b3c7-9784-4a09-bf80-f46cba1fff10",
    url: "https://testeprime.onrender.com/#/home/profile/vouchers/DYgO2nGCtc0gpCOZEOgu",
    disponivel: true,
  },
  {
    name: "Cara de Mau (Navio - 21h30)",
    date: "29/12/2025 20:07:51",
    reserva: true,
    image:
      "https://firebasestorage.googleapis.com/v0/b/prime-gourmet-v5.appspot.com/o/mtisRTzB1h4b2hWJIP0Q%2Fthumbnail.jpg?alt=media&token=dbaea706-b6a9-48ef-8c73-f37fc101800a",
    url: "https://testeprime.onrender.com/#/home/profile/vouchers/ST7Z9XQ6Q7KK",
    disponivel: true,
  },
];

AdicionarFotografia();

window.openVouchersHistorico = function () {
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
        z-index: 999999;
        display: flex;
        justify-content: center;
        height: 762px;
      }

      .device {
        width: 402px;
        height: 762px;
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
        margin-right: 30px;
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

  const imgHistorico = document.createElement("img");
  imgHistorico.src = "/inject/imagens/menu.jpg";
  imgHistorico.className = "nav-icon-override";
  document.body.appendChild(imgHistorico);

  /* HTML */
  const overlayHistorico = document.createElement("div");
  overlayHistorico.id = "voucher-overlay";
  overlayHistorico.innerHTML = `
      <div class="device">
        <div class="top">
          <div class="header">
            <div class="back"></div>
            <div class="title">Vouchers</div>
          </div>
          <div class="search">
            <input id="voucher-search" placeholder="Buscar">
          </div>
        </div>
        <div class="list" id="voucher-list"></div>
      </div>
    `;
  document.body.appendChild(overlayHistorico);

  overlayHistorico.querySelector(".back").onclick = closeVouchersHistorico;

  renderVouchersHistorico(vouchers);

  document.getElementById("voucher-search").addEventListener("input", (e) => {
    const value = e.target.value.toLowerCase();
    renderVouchersHistorico(
      vouchers.filter((v) => v.name.toLowerCase().includes(value)),
    );
  });
};

window.closeVouchersHistorico = function () {
  document.getElementById("voucher-overlay")?.remove();
  document.getElementById("voucher-style")?.remove();
};

function renderVouchersHistorico(data) {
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
      closeVouchersHistorico();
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

function AdicionarFotografia() {
  if (vouchers.find((v) => v.name === "Kätlin Fotografias (Catedral de Pedra - Canela)"))
    return;

  fetch("/status")
    .then((response) => response.json())
    .then((data) => {
      if (data.status) {
        vouchers.push({
          name: "Kätlin Fotografias (Catedral de Pedra - Canela)",
          image:
            "https://scontent-gru1-2.xx.fbcdn.net/v/t39.30808-1/277811586_4999465156756419_8966590020292770921_n.jpg?stp=dst-jpg_s200x200_tt6&_nc_cat=103&ccb=1-7&_nc_sid=2d3e12&_nc_ohc=B4g_CapW6vwQ7kNvwGzgSY_&_nc_oc=AdmKSDdS8V_H2gOeepKSEm7ojPI0GKqaa8SEiqlyc809F4oEBf8L8shQN-wtaDep5hI&_nc_zt=24&_nc_ht=scontent-gru1-2.xx&_nc_gid=g12ticg9kjG22dFa38RJmg&oh=00_AfonyTufgT7hySNdb_tKI5nWWiHkMGvJloxAMnRl507HIA&oe=6970EA80",
          reserva: true,
          disponivel: false,
          date: "Aguardando Reserva",
        });
      }
      console.log(data);
    });
}

function abrirModal() {
  document.getElementById("modal").style.display = "flex";
}

function fecharModal() {
  document.getElementById("modal").style.display = "none";
}
