const express = require('express');
const cors = require('cors');
const app = express()
const port = 5000
require('dotenv').config();
app.use(cors());
app.use(express.json());
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');


app.get('/', (req, res) => {
  res.send('Hello World!')
})




const client = new MongoClient(process.env.MONGO_URI);
async function connectToMongoDB() {
  try {
    await client.connect();
    const db=client.db("parallax-task");
    const itemsCollection=db.collection("items");


    app.post('/items', async(req, res)=>{
      const item=req.body;
      const result=await itemsCollection.insertOne(item);
      res.json(result)
    });

    app.get('/items', async(req, res)=>{
      const result=await itemsCollection.find().toArray();
      res.json(result);
    })










    
    console.log("You successfully connected to MongoDB!");

  } catch (err) {
    console.dir(err);
  }
}



connectToMongoDB().then(() => {
  app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
  });
});