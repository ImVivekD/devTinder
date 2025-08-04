const express = require('express');

const app = express();

app.use("/test",(req, res) => {
    res.send('Hello from express server!')
})

app.listen(3000, () => {
    console.log('Server is created and listneing on port 3000...')
});