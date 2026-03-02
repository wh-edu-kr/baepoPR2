const express = require('express')
const app = express()
const cors = require('cors');
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 8001;

app.get('/health', (req, res) => {
    res.json({ ok: true, service: 'backend' })
})

app.get('/api/hello', (req, res) => {
    res.json({ message: 'hello express i learn docker and TLS' })
})

app.listen(PORT, () => {
    console.log(`server is running on http://localhost:${PORT}`)
})