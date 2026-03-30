// Import Express.js
import 'dotenv/config'
import express from 'express'
import axios from 'axios'

// Create an Express app
const app = express()

// Middleware to parse JSON bodies
app.use(express.json())

// Set port and verify_token
const {WEBHOOK_VERIFY_TOKEN, API_TOKEN, BUSSINES_PHONE, API_VERSION, PORT} = process.env

// Route for GET requests
app.get('/webHook', (req, res) => {
  const {
    'hub.mode': mode,
    'hub.challenge': challenge,
    'hub.verify_token': token,
  } = req.query

  if (mode === 'subscribe' && token === WEBHOOK_VERIFY_TOKEN) {
    console.log('WEBHOOK VERIFIED')
    res.status(200).send(challenge)
  } else {
    res.status(403).end()
  }
})

// Route for POST requests
app.post('/webHook', async (req, res) => {
  const message = req.body.entry?.[0]?.changes?.[0]?.value?.messages?.[0]

  if (message && message.type === 'text') {
    const bussines_phone_number_id = req.body.entry[0].changes[0].value.metadata.phone_number_id

    // RESPONDER MENSAJE CON EL MISMO MENSAJE
    await axios({
      method: 'POST',
      url: `https://graph.facebook.com/${API_VERSION}/${BUSSINES_PHONE}/messages`,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${API_TOKEN}`,
      },
      data: {
        messaging_product: 'whatsapp',
        recipient_type: 'individual',
        to: message.from,
        type: 'text',
        text: {
          body: message.text.body,
        },
        context: {
            message_id: message.id,
        }
      },
    })

    // MARCAR MENSAJE COMO LEIDO
    await axios({
        method: 'POST',
        url: `https://graph.facebook.com/${API_VERSION}/${BUSSINES_PHONE}/messages`,
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${API_TOKEN}`,
        },
        data: {
            messaging_product: "whatsapp",
            status: "read",
            message_id: message.id,
        }
    })

  }
  res.sendStatus(200);
})

app.get('/', (req, res) => {
  res.send('Hello World!')
})

// Start the server
app.listen(PORT, () => {
  console.log(`\nListening on port ${PORT}\n`)
})
