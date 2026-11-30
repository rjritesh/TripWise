const express = require('express');
const cors = require('cors');


const app = express();
app.use(cors());


app.get("/", (req, res)=>{
    res.send('Backend server is running')

})

app.listen(5001, ()=>{
    console.log('Backend server is running on port 5001')
})