// A minimal Express server that exposes GET /hello, returning a JSON greeting.
// Run with: node hello_world.js
// Then visit: http://localhost:3000/hello

const express = require('express');
const app = express();
const PORT = 3000;

app.get('/hello', (req, res) => {
  res.json({ message: 'Hello, World!' });
});

app.listen(PORT, () => {
  console.log(`Hello World server listening on port ${PORT}`);
});
