// server.js - Simple Express server for DDoS simulation
const express = require('express');
const bodyParser = require('body-parser');
const morgan = require('morgan');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(bodyParser.json());
app.use(morgan('dev'));

// Root endpoint
app.get('/', (req, res) => {
  res.json({ message: 'Server up and running' });
});

// Simple hello endpoint
app.get('/hello', (req, res) => {
  res.json({ message: 'Hello from DDoS test server dari nini' });
});

// CPU load simulation
app.get('/compute', (req, res) => {
  const iterations = parseInt(req.query.i, 10) || 2000000;
  let x = 0;
  for (let i = 0; i < iterations; i++) {
    x += Math.sqrt(i % 1000);
  }
  res.json({ done: true, iterations, result: x.toFixed(2) });
});

// Echo endpoint (POST)
app.post('/echo', (req, res) => {
  res.json({ received: req.body });
});

// Healthcheck
app.get('/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`✅ DDoS test server listening on port ${PORT}`);
});
