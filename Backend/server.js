//const express=require(express)//common js
import express from "express"//module js
import cors from "cors"
const app=express();
//axios,fetch,react query-API request
app.use(cors())
app.get('/jokes',(req,res)=>{
    const jokes=[
        {
            id:1,
            title:'A first joke',
            content:'this is a first',
        },
        {
            id:2,
            title:'A second joke joke',
            content:'this is a second',
        },
        {
            id:3,
            title:'A third joke',
            content:'this is a third',
        },
        {   id:4,
            title:'A fourth joke',
            content:'this is a fourth',
        },
        {
            id:5,
            title:'A fifth joke',
            content:'this is a fifth',
        }
    ]
    res.send(jokes);
})

const port=process.env.PORT || 3000

app.listen(port,()=>{
    console.log(`server running at ${port}`);
})