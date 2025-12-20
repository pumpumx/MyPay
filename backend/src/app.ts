import express, { urlencoded } from 'express'
import cors from 'cors'
import { userRouter } from './route/user.route'
import { routerMainRoutes } from './config/router.config'
export const app = express()

app.use(urlencoded({ limit: '50kb' }))

app.use(cors)


//router
app.use(routerMainRoutes.user, userRouter);



