const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (req, res) => {
    res.json({
        message: 'Hello from my DevOps app!',
        status: 'running',
        version: '1.0.0',
        database: 'MongoDB connected via Docker Compose'
    });
});

app.get('/health', (req, res) => {
    res.json({ status: 'healthy' });
});

app.get('/about', (req, res) => {
    res.json({
        app: 'my-devops-project',
        description: 'My first DevOps project',
        author: 'Paramith'
    });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});