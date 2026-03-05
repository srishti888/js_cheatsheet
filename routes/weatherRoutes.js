// routes → API endpoints

import express from "express"
import { getWeather } from "../controllers/weatherController.js"

const router = express.Router()

//Routes do NOT contain heavy logic. They just connect URL → controller.
//If browser requests /weather, run this function
router.get("/weather", getWeather)

export default router