import express from "express"
import path from "path"

const app = express()
const port = 3000

const replicaApp = process.env.APP_NAME

// app.use("/images", express.static(path.join(__dirname, "images")))

app.use("/", (req, res) => {
    res.sendFile(path.join(import.meta.dirname, "index.html"))
    console.log(`Request served by ${replicaApp}`)
})

app.listen(port, () => {
    console.log(`${replicaApp} is listening on port ${port}`)
})