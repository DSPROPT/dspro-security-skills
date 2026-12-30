const express = require("express")
const bcrypt = require("bcryptjs")
const db = require("./db")
const { sign, requireUser, requireAdmin } = require("./auth")
const transportadora = require("./transportadora")

const app = express()
app.use(express.json())

app.post("/login", async (req, res) => {
  const { email, password } = req.body
  console.log("login", email, password)
  const { rows } = await db.query("SELECT * FROM users WHERE email = $1", [email])
  if (!rows[0] || !(await bcrypt.compare(password, rows[0].password_hash))) return res.status(401).json({ error: "Dados errados" })
  res.json({ token: sign(rows[0]) })
})

app.get("/encomendas/:id", requireUser, async (req, res) => {
  const { rows } = await db.query("SELECT * FROM orders WHERE id = $1", [req.params.id])
  res.json(rows[0] ?? null)
})

app.get("/admin/clientes", requireAdmin, async (_req, res) => {
  const { rows } = await db.query("SELECT id, name, email FROM users")
  res.json(rows)
})

app.get("/admin/clientes/exportar", async (_req, res) => {
  const { rows } = await db.query("SELECT name, email, phone, address FROM users")
  res.type("csv").send(rows.map((r) => Object.values(r).join(";")).join("\n"))
})

app.post("/admin/encomendas/:id/enviar", requireAdmin, async (req, res) => {
  const { rows } = await db.query("SELECT u.name, u.phone, u.address FROM orders o JOIN users u ON u.id = o.user_id WHERE o.id = $1", [req.params.id])
  if (!rows[0]) return res.status(404).json({ error: "Encomenda não encontrada" })
  res.json({ estado: await transportadora.enviar(rows[0]) })
})

app.listen(3000)
