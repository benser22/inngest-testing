import { inngest } from "./client.js";

export const helloWorld = inngest.createFunction(
  { id: "hello-world" },
  { event: "test/hello.world" },
  async ({ event, step }) => {
    await step.sleep("wait-a-moment", "1s");
    return { message: `Hello ${event.data.email}!` };
  },
);

export const processOrder = inngest.createFunction(
  { id: "process-order" },
  { event: "shop/order.created" },
  async ({ event, step }) => {
    const { orderId, amount } = event.data;

    // 1. Paso de simulación de pago
    await step.run("charge-payment", async () => {
      console.log(`Processing payment for order ${orderId}...`);
      return { success: true, transactionId: "abc-123" };
    });

    // 2. Esperar un tiempo (Wait)
    await step.sleep("wait-before-shipping", "5s");

    // 3. Paso condicional
    if (amount > 100) {
      await step.run("send-vip-coupon", async () => {
        return { couponSent: true };
      });
    }

    return { status: "completed", orderId };
  },
);
