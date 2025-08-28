import mongoose from "mongoose";

export const connection = ()=>{
    mongoose.connect("mongodb+srv://machhivivek17:PREm7LAet0CcLqFf@cluster0.njttczn.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0", {
        dbName: "NEXBACK",
    }).then(()=>{
        console.log("Connected to database.")
    }).catch(err=>{
        console.log(`Some error occured while connecting to database: ${err}`)
    })
}