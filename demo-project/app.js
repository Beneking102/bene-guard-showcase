// Demo project for bene-guard. All credentials in here are made up.
const express = require('express');
const axios = require('axios');

const app = express();

const apiKey = 'demoServiceKeyXyz9876543210abcdefgh';
const password = 'superSecretDemoPassword123abc';
const access_token = 'demoAccessTokenAbcDefGhi1234567890jk';
const jwtSecret = 'another-demo-jwt-secret-key-do-not-use';

app.get('/', (req, res) => {
  res.send('Hello from the demo app!');
});

app.get('/fetch', async (req, res) => {
  const answer = await axios.get('https://example.com', { headers: { 'x-key': apiKey } });
  res.json(answer.data);
});

app.listen(3000);
