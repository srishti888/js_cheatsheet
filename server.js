//backend part
//Express makes it very simple to define routes.
//Express is a Node.js framework used to create servers.
//config → connect external services
// models → database structure
// controllers → business logic
// routes → API endpoints

import express from "express"
import dotenv from "dotenv"
import connectDB from "./config/db.js"
import weatherRoutes from "./routes/weatherRoutes.js"
import mysql from "mysql2/promise"
import connectMySQL from "./config/mysql.js"

//helps access .env variables
dotenv.config()

//connect database
connectDB()
const mysqlDB = await connectMySQL()
//creates server
const app = express()

//Serve all files inside the "public" folder
//this is how frontend and backend are connected
app.use(express.static("public"))

app.use("/", weatherRoutes)


app.listen(3000, () => {
    console.log("Server running on port 3000")
})