//config → connect external services

// import mysql from "mysql2/promise"

// const connectMySQL = async () => {

//   const db = await mysql.createConnection({
//     host: process.env.DB_HOST,
//     user: process.env.DB_USER,
//     password: process.env.DB_PASSWORD,
//     database: process.env.DB_NAME
//   })

//   console.log("MySQL connected")

//   return db
// }

// export default connectMySQL

import mysql from "mysql2/promise"

const connectMySQL = await mysql.createConnection({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  ssl: {
    rejectUnauthorized: false
  }
})

console.log("MySQL connected (Aiven)")

export default connectMySQL