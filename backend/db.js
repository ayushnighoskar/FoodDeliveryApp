const mongoose = require('mongoose')
// const mongoDbClient = require("mongodb").MongoClient

// Local MongoDB connection (easiest for development)
const mongoURI = 'mongodb://localhost:27017/FoodDeliveryApp'

// If you want to use MongoDB Atlas, replace the connection string above with your real credentials:
// const mongoURI = 'mongodb://YOUR_USERNAME:YOUR_PASSWORD@merncluster-shard-00-00.d1d4z.mongodb.net:27017,merncluster-shard-00-01.d1d4z.mongodb.net:27017,merncluster-shard-00-02.d1d4z.mongodb.net:27017/Customer?ssl=true&replicaSet=atlas-eusy5p-shard-0&authSource=admin&retryWrites=true&w=majority'
module.exports = function (callback) {
    mongoose.connect(mongoURI, { useNewUrlParser: true }, async (err, result) => {
        if (err) {
            console.log("---" + err)
            console.log("MongoDB connection failed, using mock data...")
            
            // Mock data for testing
            const mockFoodData = [
                { _id: '1', name: 'Pancakes', CategoryName: 'Breakfast', img: 'https://source.unsplash.com/200x200/?pancakes', options: [{ half: '50', full: '100' }] },
                { _id: '2', name: 'Burger', CategoryName: 'Lunch', img: 'https://source.unsplash.com/200x200/?burger', options: [{ half: '80', full: '150' }] },
                { _id: '3', name: 'Pizza', CategoryName: 'Lunch', img: 'https://source.unsplash.com/200x200/?pizza', options: [{ half: '90', full: '160' }] },
                { _id: '4', name: 'Chips', CategoryName: 'Snacks', img: 'https://source.unsplash.com/200x200/?chips', options: [{ half: '30', full: '50' }] },
                { _id: '5', name: 'Coffee', CategoryName: 'Beverages', img: 'https://source.unsplash.com/200x200/?coffee', options: [{ half: '25', full: '40' }] }
            ];
            
            const mockCategoryData = [
                { _id: '1', CategoryName: 'Breakfast' },
                { _id: '2', CategoryName: 'Lunch' },
                { _id: '3', CategoryName: 'Snacks' },
                { _id: '4', CategoryName: 'Beverages' }
            ];
            
            callback(null, mockFoodData, mockCategoryData);
        } else {
            console.log("connected to mongo")
            const foodCollection = await mongoose.connection.db.collection("food_items");
            foodCollection.find({}).toArray(async function (err, data) {
                const categoryCollection = await mongoose.connection.db.collection("Categories");
                categoryCollection.find({}).toArray(async function (err, Catdata) {
                    callback(err, data, Catdata);
                })
            });
        }
    })
};
