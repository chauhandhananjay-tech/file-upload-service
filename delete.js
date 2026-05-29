const dbconnection = require('./mongo');

const deleteData = async () => {
    let collection = await dbconnection();
    let result = await collection.deleteMany({name:'Passionate Red'})
    console.warn(result);
    if (result.acknowledged) {
        console.log("record deleted")
    }
}

deleteData();