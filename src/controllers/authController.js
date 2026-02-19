import * as service from "../service/authService.js";

export async function register(req, res) {
  try {
    console.log("BODY RECEBIDO:", req.body);   // 👈 adicione isso

    const { name, email, password } = req.body;

    await service.register(name, email, password);

    res.status(201).json({ message: "Usuário criado" });
  } catch (err) {
    console.error("ERRO REGISTER:", err.message);  // 👈 e isso
    res.status(400).json({ error: err.message });
  }
}


export async function login(req, res) {
  try {
    const { email, password } = req.body;
    const { token, user } = await service.login(email, password);
    res.json({ token, user });
  } catch (err) {
    res.status(401).json({ error: err.message });
  }
}
  
