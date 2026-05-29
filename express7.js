/*const { MongoClient } = require("mongodb")

const url = 'mongodb://127.0.0.1:27017';
const client = new MongoClient(url);

async function database(data) {
    await client.connect();
    console.log('Database connected Successfuly to mongoDB server');

    const db = client.db('Grocery - mart');
    return db.collection('product');

}


async function main() {
    try {
        const collection = await getCollection();

        const data = await collection.find({ name: 'Samsung S24 Ultra' }.toArray);
        console.log("your data here>>>", data);

    } catch (error) {
        console.error("Kuch error aaya:", error);
    } finally {
        await client.close();
        console.log("connection close!.");
    }
    
}
*/

const { MongoClient } = require('mongodb');

const url = 'mongodb://127.0.0.1:27017';
const client = new MongoClient(url);

// 1. Sirf Connection aur Collection return karne ka function
async function getCollection() {
    await client.connect();
    console.log('Connected successfully to MongoDB server');
    
    // Yahan apna sahi database naam check kar lein (E-commerce ya Grocery-mart)
    const db = client.db('my_collections'); 
    return db.collection('products');
}

// 2. Data handle karne ke liye main function
async function main() {
    try {
        const collection = await getCollection();
        
        // Ab yahan apni query chalayein
        const data = await collection.find({ name: 'Samsung S24 Ultra' }).toArray();
        console.log("Aapka Data Yeh Raha:", data);

    } catch (error) {
        console.error("Kuch error aaya:", error);
    } finally {
        // Jab saara kaam ho jaye, tab connection band karein
        await client.close();
        console.log('Connection closed.');
    }
}

// Main function ko call karein
main();
