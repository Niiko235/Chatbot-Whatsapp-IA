import dotenv from 'dotenv'

dotenv.config()

export default {
    WEBHOOK_VERIFY_TOKEN: process.env.WEBHOOK_VERIFY_TOKEN, 
    API_TOKEN: process.env.API_TOKEN, 
    BUSSINES_PHONE: process.env.BUSSINES_PHONE, 
    API_VERSION: process.env.API_VERSION, 
    PORT: process.env.PORT || 3000
}