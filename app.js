import express from "express";
import cors from "cors";
const app = express();
// middleware
app.use(cors({
    origin: ['http://localhost:3000'],
    credentials: true,
}));
app.use(express.json());

// routers



export { app }