import express from 'express'
import webHookController from '../controllers/webhookController.js'

const router = express.Router()

router.post('/webHook', webHookController.handleIncoming)
router.get('/webHook', webHookController.verifyWebHook)

export default router
