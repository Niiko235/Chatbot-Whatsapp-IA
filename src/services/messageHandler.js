import whatsappService from './whatsappService.js'

class MessageHandler {
  async HandleIncomingMessage(message) {
    if (message.type === 'text') {
      await whatsappService.sendMessage(
        message.from,
        message.text.body,
        message.id
      )
      await whatsappService.markMessageAsRead(message.id)
    }
  }
}

export default new MessageHandler()
