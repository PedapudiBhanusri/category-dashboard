const mongoose = require("mongoose");
const { MONGO_URI } = require("./config");
const Category = require("./models/Category");

const categories = [
  {
    name: "Summer Clothes",
    itemCount: 42,
    image: "https://images.pexels.com/photos/1021693/pexels-photo-1021693.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
  },
  {
    name: "Winter Clothes",
    itemCount: 31,
    image: "https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
  },
  {
    name: "Fall Clothes",
    itemCount: 25,
    image: "https://images.pexels.com/photos/1485031/pexels-photo-1485031.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
  },
  {
    name: "Spring Clothes",
    itemCount: 38,
    image: "https://images.pexels.com/photos/1100946/pexels-photo-1100946.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
  },
  {
    name: "Formal Wear",
    itemCount: 15,
    image: "https://images.pexels.com/photos/2229490/pexels-photo-2229490.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
  },
  {
    name: "Casual Wear",
    itemCount: 56,
    image: "https://images.pexels.com/photos/3768165/pexels-photo-3768165.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
  },
];

const seedDB = async () => {
  await mongoose.connect(MONGO_URI);
  await Category.deleteMany({});
  await Category.insertMany(categories);
  console.log("Database seeded!");
  mongoose.connection.close();
};

seedDB();
