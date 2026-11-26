import 'server-only'

import Stripe from 'stripe'

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)


export const PLAN_PRICE_ID = {
'seeker_pro' : 'price_1Tfrl1Jyu4gIM7KzFfSKjrJo',
'seeker_premium' : 'price_1Tg61LJyu4gIM7KzM3odyP2P',
'recruiter_growth' : 'price_1Tg61wJyu4gIM7KzgkPwXXVb',
'recruiter_enterprise' : 'price_1Tg62TJyu4gIM7KzxETBmqve'
}