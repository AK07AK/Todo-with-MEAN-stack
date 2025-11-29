import mongoose from "mongoose";

function connect(){
    const url = process.env.DB_URL;
    console.log(url);
    mongoose.connect(url).then(()=>{
        console.log("Successfully connect with db");
    })
    .catch((err)=>{
        console.log("Something went wrong");
        console.log(err.message);
    })
}

export {connect};