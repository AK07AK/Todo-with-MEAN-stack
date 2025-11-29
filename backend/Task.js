import mongoose from "mongoose"
const taskSchema = new mongoose.Schema({
    taskName:String,
    startDate:Date,
    endDate:Date,
    description:String
})

const Task = mongoose.model('Task',taskSchema);

export default Task;
