import { app } from "./app.js";
import connectDB from "./db/index.js";
import dotenv from "dotenv";
dotenv.config();
const port = process.env.PORT || 5000

// Import and connect server
connectDB()
    .then(() => {
        app.listen(port, () => {
            console.log(`Course Master Server is running at port:${port}`);
        })
        app.use('/', (req, res) => {
            res.send('Course Master server is working')
        })
    })
    .catch((error) => console.error('MongoDB connection Failed!!', error))