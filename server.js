// Load environment variables from .env
require('dotenv').config();

// Import mongoose
const mongoose = require('mongoose');

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("MongoDB connected successfully!"))
  .catch(err => console.error("MongoDB connection error:", err));

// Define a simple schema for Person
const personSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: Number,
  favoriteFoods: [String]
});

// Create a model
const Person = mongoose.model("Person", personSchema);

// --- CREATE AND SAVE A SINGLE PERSON ---

const person = new Person({
  name: "John Doe",
  age: 25,
  favoriteFoods: ["pizza", "pasta"]
});

async function createPerson() {
  try {
    const savedPerson = await person.save();
    console.log("Person saved:", savedPerson);
  } catch (err) {
    console.error(err);
  }
}

createPerson();


// --- CREATE AND SAVE MANY PEOPLE AT ONCE ---

const arrayOfPeople = [
  { name: "Alice", age: 30, favoriteFoods: ["salad", "sandwich"] },
  { name: "Bob", age: 22, favoriteFoods: ["burger"] },
  { name: "Mary", age: 28, favoriteFoods: ["burrito", "taco"] }
];

Person.create(arrayOfPeople, (err, people) => {
  if (err) return console.error(err);
  console.log("Multiple people created:", people);
});
