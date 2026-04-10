const express = require('express');
const songRoutes = require("./routes/song.routes")
const cors = require('cors');


const app2 = express()
app2.use(cors());
app2.use(express.json())

app2.use('/', songRoutes)



module.exports = app2;