const { MongoClient } = require('mongodb');
const url = 'mongodb://localhost:27017';
const databaseName = 'my_collections'
const Client = new MongoClient(url);

async function dbconnection() {
    let result = await Client.connect();
    let db = result.db(databaseName);
    return db.collection('My_products');
}

module.exports = dbconnection;