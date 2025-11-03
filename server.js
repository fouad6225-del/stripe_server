// server.js
import express from "express";
import Stripe from "stripe";
import cors from "cors";
import bodyParser from "body-parser";
import 'dotenv/config';

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Load your Stripe Secret Key safely from .env
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

app.post("/create-payment-intent", async (req, res) => {
  try {
    const { groupId, userId, amount } = req.body;

    // Example amount in cents (you can make it dynamic)
    const paymentIntent = await stripe.paymentIntents.create({
      amount: amount || 1000, // 1000 cents = $10.00
      currency: "usd",
      metadata: { groupId, userId },
      automatic_payment_methods: { enabled: true },
    });

    res.json({
      clientSecret: paymentIntent.client_secret,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 4242;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
