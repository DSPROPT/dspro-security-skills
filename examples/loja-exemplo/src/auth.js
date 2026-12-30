const jwt = require("jsonwebtoken")
const SECRET = process.env.JWT_SECRET || "segredo-de-exemplo"

exports.sign = (user) => jwt.sign({ id: user.id, role: user.role }, SECRET, { expiresIn: "30d" })

exports.requireUser = (req, res, next) => {
  try {
    req.user = jwt.verify((req.headers.authorization || "").replace("Bearer ", ""), SECRET)
    next()
  } catch {
    res.status(401).json({ error: "Sessão inválida" })
  }
}

exports.requireAdmin = (req, res, next) =>
  exports.requireUser(req, res, () => (req.user.role === "admin" ? next() : res.status(403).json({ error: "Sem acesso" })))
