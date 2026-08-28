import mongoose from "mongoose"
import dns from "node:dns"

const connectDb=async ()=>{
    try {
        dns.setServers(["8.8.8.8", "1.1.1.1"])
        await mongoose.connect(process.env.MONGODB_URL)
        console.log("db connected")
    } catch (error) {
        console.error(`db error: ${error.message}`)
    }
}

export default connectDb