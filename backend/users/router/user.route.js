import express from 'express'
import { getAllPasswords } from '../controller/user.controller.js'

const userRoute = express.Router()
userRoute.use(express.json())

userRoute.get('/',getAllPasswords)

export default userRoute

