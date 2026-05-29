const dbconnection = require('./mongo');

const insert = async () => {
    const collection = await dbconnection();
    
    // Array of your products
    const productsToInsert = [
        { name: 'Milton', brand: 'Milton bottle', price: 500, category: 'Waterbottle' },
        { name: 'Passionate Red', brand: 'Decoy', price: 600, category: 'Perfume' },
        { name: 'JBL Go 3', brand: 'JBL', price: 1200, category: 'Stereo' },
        { name: 'JBL Bar 800 Pro', brand: 'JBL', price: 69000, category: 'Soundbar' },
        { name: 'Sony HT-S40 Real', brand: 'Sony', price: 26990, category: 'Soundbar' },
        { name: 'Sony HT-S400 Real', brand: 'Sony', price: 19990, category: 'Soundbar' }
    ];

    // Using a loop to check and insert products one by one
    for (let product of productsToInsert) {
        
        // 1. Check if a product with the same name already exists
        const existingProduct = await collection.findOne({ name: product.name });

        if (existingProduct) {
            // 2. If it exists, skip insertion and show alert message
            console.log(`"${product.name}" already exists in database. Skipped!`);
        } else {
            // 3. If it does not exist, insert it as a new product
            const result = await collection.insertOne(product);
            console.log(`"${product.name}" was new, inserted successfully! ID: ${result.insertedId}`);
        }
    }
    
    console.log("All products processed successfully!");
}

insert();