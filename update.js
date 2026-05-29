const dbconnection = require('./mongo');

const updateproduct = async() => {
    let data = await dbconnection();
    let result =await data.updateOne(
        { name: 'Milton' }, {
        $set: {
             name: 'Milton water Bottle Metal Body' }
    }
    );
    console.warn(result)
}

updateproduct();