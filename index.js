const express = require("express");
const { createProxyMiddleware } = require("http-proxy-middleware");

const app = express();

app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Methods", "GET,POST,PUT,PATCH,DELETE,OPTIONS");
  res.header(
    "Access-Control-Allow-Headers",
    "Content-Type, Authorization, X-Query-Range, X-Resolve-Pointers, X-Sort-By"
  );

  if (req.method === "OPTIONS") {
    return res.sendStatus(204);
  }
  next();
});

app.use(
  "/tiny",
  createProxyMiddleware({
    target: "https://quartz-app.dev",
    changeOrigin: true,
    pathRewrite: { "^/tiny": "/api" },
    auth: "",
    logLevel: "debug",
    onError(err, req, res) {
      console.error("Proxy error:", err);
      res.status(500).send("Proxy error");
    },
  })
);

app.listen(5050, () => {
  console.log("Proxy running at http://localhost:5050");
});
