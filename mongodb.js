const dbconnection = require('./mongo')

// all data show

dbconnection().then((resp) => {
    resp.find({}).toArray().then((data) => {
        console.warn(data)
    })
})

//only one data show

/*dbconnection().then((resp) => {
    resp.find({name:'Samsung S24 Ultra'}).toArray().then((data) => {
        console.warn(data)
    })
})*/
//console.warn(dbconnection());

// const main = async ()=> {
//     const collection = await dbconnection();
//     const productsData = await collection.find({name:'Samsung S24 Ultra'}).toArray();
//     console.warn(productsData);
// }
// main();