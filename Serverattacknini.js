// Serverattacknini.js - Express server with configurable route-level rate limiter (handler)
const express = require('express');
const bodyParser = require('body-parser');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');

const app = express();
const PORT = process.env.PORT || 3000;

// -----------------------------
// Configurable limiter via env
const DEFAULT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const DEFAULT_MAX = 100;

const RATE_WINDOW_MS = parseInt(process.env.RATE_WINDOW_MS || DEFAULT_WINDOW_MS, 10);
const RATE_MAX = parseInt(process.env.RATE_MAX || DEFAULT_MAX, 10);

// -----------------------------
// Middleware
app.use(bodyParser.json());
app.use(morgan('dev'));

// -----------------------------
// Rate limiter - place it here, before routes
const computeLimiter = rateLimit({
  windowMs: RATE_WINDOW_MS,
  max: RATE_MAX,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many requests, slow down.' },
  // handler digunakan untuk log + custom response ketika limit tercapai
  handler: (req, res, options) => {
    console.warn(`[RATE-LIMIT] Limit reached for IP ${req.ip} (windowMs=${RATE_WINDOW_MS}, max=${RATE_MAX})`);
    res.status(options && options.statusCode ? options.statusCode : 429)
       .json(options && options.message ? options.message : { error: 'Too many requests' });
  }
});

// -----------------------------
// Routes
app.get('/', (req, res) => {
  res.json({ message: 'Server up and running' });
});

app.get('/hello', (req, res) => {
  res.json({ message: 'Hello from DDoS test server dari nini' });
});

// CPU load simulation - limiter applied here
app.get('/compute', computeLimiter, (req, res) => {
  const iterations = Math.max(0, parseInt(req.query.i, 10) || 2000000);
  let x = 0;
  for (let i = 0; i < iterations; i++) {
    x += Math.sqrt(i % 1000);
  }
  res.json({ done: true, iterations, result: x.toFixed(2) });
});

app.post('/echo', (req, res) => {
  res.json({ received: req.body });
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

// -----------------------------
app.listen(PORT, () => {
  console.log(`✅ DDoS test server listening on port ${PORT}`);
  console.log(`   Rate limiter for /compute: windowMs=${RATE_WINDOW_MS} ms, max=${RATE_MAX} reqs per IP`);
});
