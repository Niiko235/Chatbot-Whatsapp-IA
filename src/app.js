import express from 'express'
import config from './config/env.js'
import webHookRoutes from './routes/webHookRoutes.js'

const app = express()
app.use(express.json())

app.use('/', webHookRoutes)

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.listen(config.PORT, () => {
  console.log(`\nListening on port ${config.PORT}\n`)
})
