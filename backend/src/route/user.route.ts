import { Router } from "express";
import { userControllerRoutes } from "../config/router.config";



export const userRouter = Router()


userRouter.route(userControllerRoutes.register).post() //register controller)
userRouter.route(userControllerRoutes.login).post() //login controller 

userRouter.route(userControllerRoutes.verify).post() //verify user controller 
userRouter.route(userControllerRoutes.delete).post() //delete user controller 




