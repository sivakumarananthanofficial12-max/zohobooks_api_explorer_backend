require("dotenv").config();
const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;


app.post("/proxy", async (req, res) => {
  try {
    const { url, method, token, params, data } = req.body;

    if (!url || !method || !token) {
      return res.status(400).json({
        error: "url, method, and token are required",
      });
    }

    const response = await axios({
      url: url,
      method: method,
      headers: {
        Authorization: `Zoho-oauthtoken ${token}`,
        "Content-Type": "application/json",
      },
      params: params || {},
      data: data || {},
    });

    res.json(response.data);
  } catch (error) {
    console.error("Proxy Error:", error.response?.data || error.message);

    res.status(error.response?.status || 500).json({
      error: error.response?.data || "Something went wrong",
    });
  }
});

app.listen(PORT, () => console.log(`Server running on ${PORT}`));