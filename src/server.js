const app = require('./app');
const mongoose = require('mongoose');

const connectDB = async () => {
    await mongoose.connect(process.env.DB_URL);
};

connectDB().then(() => {
    console.log("Connected to MongoDB successfully");
    app.listen(process.env.PORT || 3000, () => {
        console.log('Server is running on http://localhost:3000');
    });
}).catch(err => {
    console.log("Error connecting to MongoDB:", err.message);
    process.exit(1);
});
