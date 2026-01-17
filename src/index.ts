import express from "express";
import { serve } from "inngest/express";
import { inngest } from "./inngest/client.js";
import { helloWorld, processOrder } from "./inngest/functions.js";

const app = express();
const PORT = 3000;

app.use(express.json());

// Endpoint para disparar eventos manualmente
app.post("/trigger", async (req, res) => {
  const { orderId, amount } = req.body;
  await inngest.send({
    name: "shop/order.created",
    data: { orderId, amount },
  });
  res.json({ message: "Evento enviado!" });
});

// Endpoint de Inngest
app.use(
  "/api/inngest",
  serve({ client: inngest, functions: [helloWorld, processOrder] }),
);

app.listen(PORT, () => {
  console.log(`✅ Servidor escuchando en http://localhost:${PORT}`);
  console.log(
    `📡 Inngest endpoint listo en http://localhost:${PORT}/api/inngest`,
  );
});
