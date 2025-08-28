import express from "express";
import { config } from "dotenv";                                                                                                                                                                                                      
import { connection } from "./database/connection.js";
import userRouter from "./routes/userRoutes.js";
import cors from "cors";
import productRouter from "./routes/productRoutes.js";


config({ path: "./config/config.env" });

const app = express();
app.use(express.json());

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE"]
}));

connection();

app.use("/", userRouter);
app.use('/', productRouter);

export default app;