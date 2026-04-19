require("dotenv").config()
const express = require("express")
const app = express()

// Host this webapp on defined PORT and HOST or default to port 3000 on localhost.
const PORT = process.env.PORT || 3000
const HOST = process.env.HOST || "localhost"

// Import the database server for handling API requests.
const dbServer = require("./Back-End/controllers/routes.js")

// Middleware for parsing incoming request bodies in middleware.
app.use(express.urlencoded({ extended: true }))
app.use(express.json())

// Use the database server for handling API requests at the "/api" endpoint.
app.use("/api", dbServer)

app.listen(PORT, HOST, () => {
    // Console log where the connection is being hosted for testing.
    console.log(`Server is running on http://${HOST}:${PORT}`)
})