const express = require('express')

const app =  express()
const port = 4000

app.get('/', (req, res) => {
    res.send('hello shashank')
})


app.get('/instagram', (req, res) => {
        res.send( 'shashank singh ')
})

app.listen(port, () => {
    console.log(`app is listning on ${port}`)
})