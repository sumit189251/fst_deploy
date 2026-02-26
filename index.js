require('dotenv').config()
const express = require('express')

const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('Hello World!')
})
app.get('/login',(req, res) => {
  res.send('<h1>welcome to login page</h1>')

})
app.get('/home',(req, res) => {
  res.send('<h1>welcome to home page</h1>')

})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})
