const express = require('express');
const app = express();
const port = process.env.PORT || 8080;

app.get('/', (req, res) => {
  res.send('Hello from Node.js CI/CD Pipeline on Azure App Service! (v1)');
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
