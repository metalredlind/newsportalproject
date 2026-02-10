require("node:dns").setServers(["1.1.1.1", "8.8.8.8"]); // Fix for Node 22+ SRV DNS issue on Windows causing MongoDB Atlas ECONNREFUSED

const express = require('express');
const app = express();
const dotenv = require('dotenv');
const cors = require('cors');
const body_parser = require('body-parser');
const db_connect = require('./utilities/db');

dotenv.config();

app.use(body_parser.json());

if (process.env.mode === 'production') {
    app.use(cors())
} else {
    app.use(cors({
        origin: ["http://localhost:5173", "http://localhost:3000"],
        credentials: true
    }))
}

const port = process.env.PORT;

app.use('/', require('./routes/authRoutes'));
app.use('/', require('./routes/newsRoutes'));
app.get('/', (req,res)=>res.send("Hello Easy"));

db_connect();

app.listen(port, ()=>console.log(`Server is running on port ${port}`));