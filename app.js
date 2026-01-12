/**
 * Zilliant test application for vulnerability scanning with Nexus NPM repository.
 * This is a test application for Backline's SCA remediation with Nexus integration.
 */

const express = require('express');
const _ = require('lodash');
const axios = require('axios');
const minimist = require('minimist');
const fetch = require('node-fetch');
const qs = require('qs');
const { getConfig, formatOutput, validateInput } = require('@zilliant/utils');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Health check endpoint
app.get('/', (req, res) => {
  const config = getConfig();
  res.json({
    status: 'ok',
    message: 'Zilliant NPM test application running',
    config
  });
});

// Data endpoint using lodash
app.get('/data', (req, res) => {
  const data = [
    { id: 1, name: 'Item A', value: 100 },
    { id: 2, name: 'Item B', value: 200 },
    { id: 3, name: 'Item C', value: 150 }
  ];

  const sorted = _.sortBy(data, ['value']);
  const total = _.sumBy(data, 'value');

  res.json({
    items: sorted,
    total,
    formatted: formatOutput({ total })
  });
});

// Validate endpoint using internal utils
app.post('/validate', (req, res) => {
  try {
    validateInput(req.body.data);
    res.json({ valid: true, formatted: formatOutput(req.body.data) });
  } catch (error) {
    res.status(400).json({ valid: false, error: error.message });
  }
});

// Parse query string endpoint using qs
app.get('/parse', (req, res) => {
  const parsed = qs.parse(req.query);
  res.json({ parsed });
});

// Fetch external data endpoint
app.get('/fetch', async (req, res) => {
  try {
    const response = await fetch('https://api.github.com/zen');
    const text = await response.text();
    res.json({ wisdom: text });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// CLI args parser example
const args = minimist(process.argv.slice(2));
console.log('CLI args:', args);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log('Config:', getConfig());
});
