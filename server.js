import express from "express";
import { createProxyMiddleware } from "http-proxy-middleware";
import https from "https";
import axios from "axios";

const app = express();

// Permite JSON no POST
app.use(express.json());

/* ===========================
   ROTAS LOCAIS (ANTES DO PROXY)
   =========================== */
const WORKER_BASE_URL =
  "https://to-do-list-kv-template.gustavohlucianodev.workers.dev";

const httpsAgent = new https.Agent({
  rejectUnauthorized: false,
});
// GET /status
app.get("/status", async (req, res) => {
  try {
    const response = await axios.get(`${WORKER_BASE_URL}/status`, {
      httpsAgent,
    });

    res.status(200).json(response.data);
  } catch (error) {
    console.error("Erro na requisição:", error.message);

    res.status(500).json({
      error: "Erro ao consultar status externo",
      message: error.message,
    });
  }
});


// POST /status
app.post("/status", async (req, res) => {
  try {
    const { status } = req.body;

    const response = await axios.post(
      `${WORKER_BASE_URL}/status`,
      { status },
      { httpsAgent },
    );

    res.status(200).json(response.data);
  } catch (error) {
    console.error("Erro na requisição:", error.message);

    res.status(500).json({
      error: "Erro ao atualizar status externo",
      message: error.message,
    });
  }
});

app.post("/sortezinha", async (req, res) => {
  try {
    const { quantidade } = req.body;

    const response = await axios.post(
      `${WORKER_BASE_URL}/sortezinha`,
      { quantidade },
      { httpsAgent },
    );

    res.status(200).json(response.data);
  } catch (error) {
    console.error("Erro na requisição:", error.message);

    res.status(500).json({
      error: "Erro ao salvar sortezinha",
      message: error.message,
    });
  }
});

app.get("/sortezinha", async (req, res) => {
  try {
    const response = await axios.get(
      `${WORKER_BASE_URL}/sortezinha`,
      { httpsAgent },
    );

    res.status(200).json(response.data);
  } catch (error) {
    console.error("Erro na requisição:", error.message);

    res.status(500).json({
      error: "Erro ao consultar sortezinha",
      message: error.message,
    });
  }
});



/* ===========================
   ARQUIVOS ESTÁTICOS
   =========================== */

app.use("/inject", express.static("public"));

/* ===========================
   PROXY
   =========================== */

const agent = new https.Agent({
  rejectUnauthorized: false,
});

app.use(
  "/",
  createProxyMiddleware({
    target: "https://app.primegourmet.club",
    changeOrigin: true,
    ws: true,
    agent,
    secure: false,
    selfHandleResponse: true,

    onProxyReq(proxyReq) {
      proxyReq.removeHeader("accept-encoding");
    },

    onProxyRes(proxyRes, req, res) {
      const contentType = proxyRes.headers["content-type"] || "";

      if (!contentType.includes("text/html")) {
        proxyRes.pipe(res);
        return;
      }

      let body = Buffer.from([]);

      proxyRes.on("data", (chunk) => {
        body = Buffer.concat([body, chunk]);
      });

      proxyRes.on("end", () => {
        let html = body.toString("utf8");

        res.writeHead(200, {
          "content-type": "text/html; charset=utf-8",
        });

        html = html.replace(
          "</head>",
          `<link rel="stylesheet" href="/inject/historico/historico.css"></head>`,
        );

        html = html.replace(
          "</body>",
          `<script src="/inject/historico/historico.js"></script></body>`,
        );

        html = html.replace(
          "</head>",
          `<link rel="stylesheet" href="/inject/vouchers/vouchers.css"></head>`,
        );

        html = html.replace(
          "</body>",
          `<script src="/inject/vouchers/vouchers.js"></script></body>`,
        );

        html = html.replace(
          "</body>",
          `<img src="/inject/imagens/menu.jpg" class="nav-icon-override" />
          <div class="modal-overlay" id="modal" style="display:none;">
            <div class="modal-alert">
              <h2>Processando Voucher</h2>
              <p>Você receberá uma notificação com o passo a passo quando o voucher estiver liberado.</p>
              <button onclick="fecharModal()">OK</button>
            </div>
          </div>

          </body>`,
        );

        res.end(html);
      });
    },
  }),
);

app.listen(3000, () => {
  console.log("🚀 Proxy ativo em http://localhost:3000");
});
