import express , { Application} from 'express'
import cors from 'cors'
import morgan from 'morgan'
import dotenv from 'dotenv'
import { connectDB } from './infrastructure/config/db'  

dotenv.config()

connectDB()

const app: Application = express()

app.use(cors({
    origin: '*',
    credentials: true
}))

app.use(morgan('dev'))

app.use(express.json())



export default app