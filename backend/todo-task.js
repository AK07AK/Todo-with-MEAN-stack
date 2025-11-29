import { Router } from "express";
import app from "./app.js";
import Task from "./task.js";
const taskRouter = Router();


taskRouter.get("/task",async (request,response)=>{
    const tasks = await Task.find();

    if(!tasks || tasks.length==0)
    {
        return response.status(404).send("No Tasks found");
    }

    return response.status(200).send(tasks);
})
taskRouter.post("/task",async(request,response)=>{
    const {taskName,endDate,description} = request.body;

    if(!taskName || taskName.length===0 || taskName===null)
    {
        return response.status(400).json({message:"Task name is required"});
    }

    //description
    if(!description || description.length===0 || description===null)
    {
        return response.status(400).json({message:"Please provide a description for your task"});
    }
    const currDate = Date.now();

    const newTask = new Task({
        taskName:taskName,
        startDate:currDate,
        endDate:endDate,
        description:description
    })
    await newTask.save();
    return response.status(201).json({message:"SUCCESS",data:newTask});

})

export default taskRouter;