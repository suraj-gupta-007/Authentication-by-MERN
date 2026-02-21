const express = require('express');
const app = express();
const db = require('./models/db')
require('dotenv').config();
const PORT = 3000 || process.env.port; 
const bodyparser = require('body-parser');
const cors = require('cors');
const AuthRouter = require('./router/authrouter');


app.get('/',(req,res)=> {
    res.send('PONG')
})

app.use(bodyparser.json());
app.use(cors());

app.use('/auth',AuthRouter);

app.listen(PORT,()=>{
    console.log(`listrning on port ${PORT}`);
})