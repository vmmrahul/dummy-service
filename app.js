const express = require('express');
const bodyParser = require('body-parser');
const app = express();

app.use(bodyParser.json());

// --------- DUMMY RESTAURANTS ----------
const restaurants = [
  { id: "1", name: "Tiffin House", distance: 1.2, min_order: 80 },
  { id: "2", name: "Punjabi Dhaba", distance: 2.1, min_order: 100 },
  { id: "3", name: "Healthy Meals", distance: 0.9, min_order: 120 }
];

// --------- DUMMY MENUS ----------
const menus = {
  "1": [
    { id: "m1", name: "Paneer Wrap", price: 120 },
    { id: "m2", name: "Aloo Paratha", price: 60 },
    { id: "m3", name: "Mixed Veg", price: 90 }
  ],
  "2": [
    { id: "m4", name: "Chole Kulche", price: 70 },
    { id: "m5", name: "Rajma Rice", price: 100 }
  ],
  "3": [
    { id: "m6", name: "Sprout Salad", price: 80 },
    { id: "m7", name: "Oats Bowl", price: 90 }
  ]
};

// --------- SESSION (ONLY TEMP MEMORY) ----------
let sessions = {};

// =============================================
// 1) GET SESSION
// =============================================
app.get('/session/get', (req, res) => {
  const phone = req.query.phone;
  return res.json(sessions[phone] || { phone, step: "start", invalidCount: 0 });
});

// ================= CONFIG STORAGE =================
let config = {
  baseUrl: "http://localhost:3000"   // default value
};

// Get BASE URL
app.get('/config', (req, res) => {
  res.json({ baseUrl: config.baseUrl });
});

// Update BASE URL
app.post('/config', (req, res) => {
  const { baseUrl } = req.body;
  if (!baseUrl) return res.status(400).json({ error: "baseUrl required" });

  config.baseUrl = baseUrl;
  res.json({ success: true, baseUrl });
});


// =============================================
// 2) SET SESSION
// =============================================
app.post('/session/set', (req, res) => {
  const { phone, step, data, invalidCount } = req.body;

  sessions[phone] = {
    phone,
    step: step || sessions[phone]?.step || "start",
    data: data || sessions[phone]?.data || {},
    invalidCount: invalidCount ?? sessions[phone]?.invalidCount ?? 0
  };

  res.json({ success: true, session: sessions[phone] });
});

// =============================================
// 3) GET RESTAURANTS (ALWAYS RETURNS DUMMY)
// =============================================
app.get('/restaurants', (req, res) => {
  res.json(restaurants);
});

// =============================================
// 4) GET MENU OF RESTAURANT
// =============================================
app.get('/restaurants/:id/menu', (req, res) => {
  const id = req.params.id;
  res.json(menus[id] || []);
});

// =============================================
// 5) PARSE MENU SELECTION
// Example input:
// rawText: "1,2"
// menu: [{id,name,price}...]
// =============================================
app.post('/parse-selection', (req, res) => {
  const { rawText } = req.body;

  // For dummy backend we always return parsed items
  return res.json({
    valid: true,
    items: [
      { id: "m1", qty: 1 },
      { id: "m2", qty: 2 }
    ]
  });
});

// =============================================
// 6) VALIDATE TOTAL
// Input: items [{id,qty}]
// Output: summary + total
// =============================================
app.post('/validate-total', (req, res) => {
  return res.json({
    items: [
      { name: "Paneer Wrap", qty: 1, price: 120 },
      { name: "Aloo Paratha", qty: 2, price: 60 }
    ],
    total: 240
  });
});

// =============================================
// 7) CREATE ORDER (DUMMY)
// =============================================
app.post('/orders', (req, res) => {
  return res.json({
    orderId: "ORDER12345",
    paymentUrl: "https://payment.example/test"
  });
});

// =============================================
app.listen(3000, () => console.log("Dummy backend running on port 3000"));
