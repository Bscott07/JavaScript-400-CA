const express = require("express");
const http = require("http");
const app = express();
app.use(express.json());
app.post("/test", async (req, res, next) => {
  try {
    throw new Error("test error");
  } catch (err) {
    next(err);
  }
});
app.use((err, req, res, next) => {
  console.log("ERRSTACK", err.stack);
  res.status(500).json({ msg: err.message });
});
const server = app.listen(6001, () => {
  const data = JSON.stringify({});
  const options = {
    hostname: "127.0.0.1",
    port: 6001,
    path: "/test",
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Content-Length": Buffer.byteLength(data),
    },
  };
  const req = http.request(options, (res) => {
    let body = "";
    res.on("data", (chunk) => (body += chunk));
    res.on("end", () => {
      console.log("STATUS", res.statusCode);
      console.log(body);
      server.close();
    });
  });
  req.on("error", (e) => {
    console.error("REQERR", e);
    server.close();
  });
  req.write(data);
  req.end();
});
