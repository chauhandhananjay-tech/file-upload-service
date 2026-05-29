const express = require('express');
const dbconnection = require('./mongo');
const { mongo } = require('mongoose');

const app = express();
app.use(express.json());

app.get('/', async (req, resp) => {
    let data = await dbconnection();
    data = await data.find().toArray();
    console.log(data,"data not found")
    resp.send(data)
});

app.post('/',async (req, resp) => {
    let data = await dbconnection();
    let result = await data.insertOne(req.body)
    resp.send(result)
})

app.put('/',async (req, resp) => {
    let data = await dbconnection();
    let resultv = data.updateOne(
        { name: "oppo F2" },
        {$set:{name:"oppo F22"}}
    );
    resp.send({ result: "updated" }) 
})

app.delete('/:id',async (req, resp) => {
    console.log(req.params.id);
    const data = await dbconnection();
    const result = await data.deleteOne({ _id: new mongo.ObjectId(req.params.id) });
    resp.send(result)
})
app.listen(5000)