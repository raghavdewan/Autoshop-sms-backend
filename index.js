const express = require("express");
const cors = require("cors");
const axios = require("axios");

const app = express();
app.use(cors({
  origin: "*",
  methods: ["GET", "POST", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
}));
app.options("*", cors());
app.use(express.json());

// Exotel credentials
const ACCOUNT_SID = "caretaker1";
const API_KEY = "e13d5aa390e92e49fc1d712539c17860129a44845b4fe909";
const API_TOKEN = "059d8c1b3c23a73b924297df7afc4bb92387ea2aaff883fa";
const SUBDOMAIN = "api.in.exotel.com";

app.get("/", (req, res) => {
  res.json({ status: "AutoShop SMS Backend is running!" });
});

app.post("/send-sms", async (req, res) => {
  const { to, from, body } = req.body;

  if (!to || !from || !body) {
    return res.status(400).json({ error: "Missing to, from, or body" });
  }

  try {
    const url = `https://${SUBDOMAIN}/v1/Accounts/${ACCOUNT_SID}/Sms/send.json`;

    const params = new URLSearchParams();
    params.append("From", from);
    params.append("To", to);
    params.append("Body", body);

    const response = await axios.post(url, params.toString(), {
      auth: { username: API_KEY, password: API_TOKEN },
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
    });

    res.json({ success: true, data: response.data });
  } catch (err) {
    const errData = err.response?.data || err.message;
    console.error("Exotel error:", errData);
    res.status(500).json({ success: false, error: errData });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
