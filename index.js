const express  = require('express')

require('dotenv').config()

const app = express();

// const port = 4000

app.get('/',(req,res) => {

    res.send('hello world')

})

app.get('/twitters', (req, res)=>{

    res.send('<a>https://www.youtube.com/@PrashPlay_s<a/>')

})

app.listen(process.env.PORT,()=>{
        console.log(`Congratulations your server is running in the port number`)
})