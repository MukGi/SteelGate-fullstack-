import express from 'express'
import 'dotenv/config'
import userRoute from './users/router/user.route.js'
import { DB_Connect } from './users/DB/DB_Link.js'


const server = express()
const PORT = process.env.PORT

DB_Connect()
server.use(express.json())

server.use('/',userRoute)

server.listen(PORT, ()=>{
    console.log(`Server active on http://localhost:${PORT}`)
})

