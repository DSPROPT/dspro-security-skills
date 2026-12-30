const https = require("https")

const agent = new https.Agent({ rejectUnauthorized: false })

exports.enviar = ({ name, phone, address }) =>
  new Promise((resolve, reject) => {
    const req = https.request("https://api.transportadora.example/envios", { method: "POST", agent, headers: { "Content-Type": "application/json" } }, (res) => resolve(res.statusCode))
    req.on("error", reject)
    req.end(JSON.stringify({ name, phone, address }))
  })
