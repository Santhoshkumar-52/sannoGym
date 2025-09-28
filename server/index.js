const express = require('express');
require('dotenv').config({ path: './env/.env' });
const cors = require('cors')
const router = require('./mainRoute/mainRoute.js')

const app = express() // using express.js

const PORT = process.env.PORT || 5000; // for port from .env

app.use(cors()); // for verfiying frontend request
app.use(express.json()); // for body parsing from html reponse
app.use('/api', router)

app.get('/', (req, res) => { // default get method
    res.status(200);
    res.json({
        'message': "Hello Client",
        'status': 200
    });
})


app.listen(PORT, () => { //default listen port
    console.log(`Server started Running in ${PORT}`)
})
