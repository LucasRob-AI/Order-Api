const express = require("express");
const mongoose = require("mongoose");

const app = express();

/* PERMITIR JSON NAS REQUISIÇÕES */
app.use(express.json());

/* CONEXÃO COM O MONGODB ATLAS */
mongoose.connect("mongodb://lucaslr1001_db_user:25072018LA@ac-n1uiuhm-shard-00-00.dwrvfb6.mongodb.net:27017,ac-n1uiuhm-shard-00-01.dwrvfb6.mongodb.net:27017,ac-n1uiuhm-shard-00-02.dwrvfb6.mongodb.net:27017/?ssl=true&replicaSet=atlas-5p9pff-shard-0&authSource=admin&appName=Cluster0")
.then(() => console.log("MongoDB conectado"))
.catch(err => console.log(err));

/* MODELO */
const Order = require("./models/Order");

/* ROTA TESTE */
app.get("/", (req, res) => {
  res.send("API funcionando!");
});

/* CRIAR PEDIDO */
app.post("/orders", async (req, res) => {
  try {
    const order = new Order(req.body);
    await order.save();
    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/* LISTAR PEDIDOS */
app.get("/orders", async (req, res) => {
  try {
    const orders = await Order.find();
    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/* ATUALIZAR PEDIDOS */
app.put("/orders/:id", async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(order);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/* DELETAR PEDIDO */
app.delete("/orders/:id", async (req, res) => {
  try {
    await Order.findByIdAndDelete(req.params.id);
    res.json({ message: "Pedido deletado com sucesso" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/* INICIAR SERVIDOR */
app.listen(3000, () => {
  console.log("Servidor rodando na porta 3000");
});