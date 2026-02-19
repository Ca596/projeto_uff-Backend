export function validateUser(req, res, next) {
  const { name, email, password } = req.body;

  if (!name || !email || !password)
    return res.status(400).json({ error: "Campos obrigatórios faltando" });

  if (password.length < 6)
    return res.status(400).json({ error: "Senha muito curta" });

  next();
}

export function validateTask(req, res, next) {
  const { title } = req.body;

  if (!title)
    return res.status(400).json({ error: "Título é obrigatório" });

  next();
}
