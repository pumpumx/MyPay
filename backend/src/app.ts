import express, { urlencoded } from 'express'
import cors from 'cors'
export const app = express()

app.use(urlencoded({ limit: '50kb' }))

app.use(cors)

