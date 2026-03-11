const express = require('express');
const app = express();
const port = 5000; // internal container port

app.get('/', (req, res) => {
    res.send('Hello from Week 6 Node.js app!');
});

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});