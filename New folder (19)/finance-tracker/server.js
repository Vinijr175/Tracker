const express = require('express');
const fs = require('fs');
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static('public'));

app.get('/api/transactions', (req, res) => {
    const data = JSON.parse(fs.readFileSync('data.json'));
    res.json(data);
});

app.post('/api/transactions', (req, res) => {
    fs.writeFileSync('data.json', JSON.stringify(req.body, null, 2));
    res.status(201).send();
});

app.listen(PORT, () => console.log(`Server: http://localhost:${PORT}`));