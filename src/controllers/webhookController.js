import config from '../config/env.js'
import messageHandler from '../services/messageHandler.js'

class WebHookController {
  async handleIncoming(req, res) {
    const message = req.body.entry?.[0]?.changes?.[0]?.value?.messages?.[0]

    if (message && message.type === 'text') {
      await messageHandler.HandleIncomingMessage(message)
    }

    res.sendStatus(200)
  }

  verifyWebHook(req, res) {
    const {
      'hub.mode': mode,
      'hub.challenge': challenge,
      'hub.verify_token': token,
    } = req.query

    if (mode === 'subscribe' && token === config.WEBHOOK_VERIFY_TOKEN) {
      console.log('WEBHOOK VERIFIED')
      res.status(200).send(challenge)
    } else {
      res.status(403).end()
    }
  }
}

export default new WebHookController()
