/*const { MongoClient } = require('mongodb');
const database = 'E-commerce';
const url = 'mongodb://localhost:27017';
const client = new MongoClient(url);


async function getData() {
    let result = client.connect();
    let db = result.db(database);
    let collection = db.collection('products');
    let response = await collection.find({}).toArray();
    console.log(response);
}
getData();
*/

/*
mongodb connection with gui MongoDB Compass
 */

const { MongoClient } = require('mongodb');

// 1. URL aur Client define karein
const url = 'mongodb://127.0.0.1:27017';
const client = new MongoClient(url);

async function getData() {
    try {
       
        await client.connect();
        console.log('Connected successfully to MongoDB server');
        
        const db = client.db('Grocery-mart');
        const collection = db.collection('products');

       
        const result = await collection.find({name:'Samsung S24 Ultra'}).toArray();
        console.log(result);

    } catch (error) {
        
        console.error("Kuch error aaya:", error);
    } finally {

        await client.close();
    }
}

// Function call 
getData();