const express = require('express')
const app = express()
const port = 3000

app.get('/users', (request, response) => {
  response.json('Olá meu povo!')
})

app.listen(port, () => {
  console.log(`App rodando em:http://localhost${port}`)
})
