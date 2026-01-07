const mongoose = require('mongoose');

const MONGO_URI = `mongodb://${process.env.MONGO_USER}:${process.env.MONGO_PASSWORD}@${process.env.MONGO_HOST}:${process.env.MONGO_PORT}/${process.env.MONGO_DB_NAME}?authSource=admin&replicaSet=rs0`;

mongoose.connect(MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})

//  .connect("mongodb://root:rootpassword@auth-db:27017/T&O?authSource=admin")

// .connect("mongodb://127.0.0.1:27017/T&O")
.then(() => {
  console.log("Connected to MongoDB successfully!");
})
.catch((err) => {
  console.error("MongoDB connection error:", err);
});
