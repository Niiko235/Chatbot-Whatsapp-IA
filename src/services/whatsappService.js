import axios from 'axios'
import config from '../config/env.js'

class WhatsappService {
  async sendMessage(to, text, messageId) {
    try {
      // RESPONDER MENSAJE CON EL MISMO MENSAJE
      await axios({
        method: 'POST',
        url: `https://graph.facebook.com/${config.API_VERSION}/${config.BUSSINES_PHONE}/messages`,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${config.API_TOKEN}`,
        },
        data: {
          messaging_product: 'whatsapp',
          to: to,
          type: 'text',
          text: {
            body: text,
          },
          context: {
            message_id: messageId,
          },
        },
      })
    } catch (error) {
      console.error('Error sending message:', error)
    }
  }

  async markMessageAsRead(messageId) {
    try {
      await axios({
        method: 'POST',
        url: `https://graph.facebook.com/${config.API_VERSION}/${config.BUSSINES_PHONE}/messages`,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${config.API_TOKEN}`,
        },
        data: {
          messaging_product: 'whatsapp',
          status: 'read',
          message_id: messageId,
        },
      })
    } catch (error) {
      console.error('Error marking message as read:', error)
    }
  }
}

export default new WhatsappService()
