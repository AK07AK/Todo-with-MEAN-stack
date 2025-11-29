import express from "express";
import { config } from "dotenv";
import taskRouter from "./todo-task.js";
config();
const app = express();

app.use(express.json());
app.use("/",taskRouter);

export default app;