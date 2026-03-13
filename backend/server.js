import dotenv from 'dotenv';
dotenv.config();
import { MongoClient, ObjectId} from 'mongodb'
import express from 'express'
import cors from 'cors'
const app = express()
app.use(express.json())
app.use(cors())
const port = 3000
const client=new MongoClient(process.env.MONGO_URI)
let db
const connect=async()=>{
    try{
        await client.connect()
        db=client.db("passbolt")
        console.log("connected to db")
    }catch(err){
        console.log(err)
    }
}
connect()
app.get('/', async(req, res) => {
    try{
        const data= await db.collection("userdata").find({}).toArray()
        res.json(data)
    }
    catch(err){
        res.status(500).json({error:err.message})
    }
})
app.post('/', async(req, res) => {
    try{
        // console.log("req:",req)
        const data= await db.collection("userdata").insertOne(req.body)
        res.json({insertedId: data.insertedId})
    }
    catch(err){
        res.status(500).json({error:err.message}) 
    }
})
app.delete('/', async(req, res) => {
    try{
        
        const data= await db.collection("userdata").deleteOne({_id: new ObjectId(req.body._id)})
        res.json({deletedcount: data.deletedCount})
    }
    catch(err){
        res.status(500).json({error:err.message})
    }
})
app.put('/', async(req, res) => {
    try{
        // console.log("id:",req.body);
        const data= await db.collection("userdata").updateOne({_id:new ObjectId(req.body._id)},{$set:{site:req.body.site,username:req.body.username,password:req.body.password}})
        res.json({Modified: data.modifiedCount})
    }
    catch(err){
        res.status(500).json({error:err.message})
        console.log(err)
    }
})

app.listen(port, () => {
  console.log(`Example app listening on port http://localhost:${port}`)
})
