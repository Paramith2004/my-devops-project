const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.json({
        message: 'Hello from my DevOps app!',
        status: 'running',
        version: '1.0.0'
    });
});

app.get('/health', (req, res) => {
    res.json({ status: 'healthy' });
});

app.get('/about', (req, res) => {
    res.json({
        app: 'my-devops-project',
        description: 'My first DevOps project',
        author: 'your name here'
    });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});