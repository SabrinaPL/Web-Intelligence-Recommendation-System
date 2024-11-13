
import express from 'express'
import { UserController } from '../../controllers/user-controller.js'

export const userRouter = express.Router()

const controller = new UserController()

userRouter.get('/', controller.getAllUsers)
