const express = require('express');
const cors = require('cors');


const app = express();
app.use(cors());


app.get("/", (req, res)=>{
    res.send('Backend server is running')

})

app.get("/api/trips", ( req, res)=>{
    res.send({trips: ["Trip 1", "Trip 2", "Trip 3"] })
})

app.listen(5001, ()=>{
    console.log('Backend server is running on port 5001')
})