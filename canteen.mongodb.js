// Campus Canteen Ordering Application - MongoDB Part B
// Run these commands in mongosh. Run the setup section only once.

use canteenDB;

// Initial setup data (run once).
db.dishes.insertMany([
  {
    id: 1, name: "Veg Burger", cuisine: "Western",
    category: "Snacks", price: 90, quantityAvailable: 20
  },
  {
    id: 2, name: "Paneer Wrap", cuisine: "Indian",
    category: "Snacks", price: 120, quantityAvailable: 0
  },
  {
    id: 3, name: "Masala Dosa", cuisine: "South Indian",
    category: "Breakfast", price: 80, quantityAvailable: 15
  },
  {
    id: 4, name: "Idli Sambar", cuisine: "South Indian",
    category: "Breakfast", price: 60, quantityAvailable: 10
  },
  {
    id: 5, name: "Cold Coffee", cuisine: "Cafe",
    category: "Beverages", price: 70, quantityAvailable: 25
  },
  {
    id: 6, name: "Chole Bhature", cuisine: "Indian",
    category: "Main Course", price: 110, quantityAvailable: 0
  }
]);

// Q5. New menu item: insert Veg Sandwich and display all Snacks dishes.
db.dishes.insertOne({
  id: 7,
  name: "Veg Sandwich",
  cuisine: "Western",
  category: "Snacks",
  price: 65,
  quantityAvailable: 30
});
db.dishes.find({ category: "Snacks" });

// Q6. Budget search: show only name and price, inclusive range 70-110.
db.dishes.find(
  { price: { $gte: 70, $lte: 110 } },
  { _id: 0, name: 1, price: 1 }
);

// Q7. Available Breakfast and Beverages items, sorted by price ascending.
db.dishes.find({
  category: { $in: ["Breakfast", "Beverages"] },
  quantityAvailable: { $gt: 0 }
}).sort({ price: 1 });

// Q8. Increase every Snacks price by 10; add chef-special to dish id 3
// without creating duplicate tags.
db.dishes.updateMany(
  { category: "Snacks" },
  { $inc: { price: 10 } }
);
db.dishes.updateOne(
  { id: 3 },
  { $addToSet: { tags: "chef-special" } }
);

// Q9. End-of-day stock update: all four operations in one ordered bulkWrite.
db.dishes.bulkWrite([
  {
    insertOne: {
      document: {
        id: 8,
        name: "Fruit Juice",
        cuisine: "Cafe",
        category: "Beverages",
        price: 55,
        quantityAvailable: 12
      }
    }
  },
  {
    updateOne: {
      filter: { id: 5 },
      update: { $inc: { quantityAvailable: -5 } }
    }
  },
  {
    updateOne: {
      filter: { id: 15 },
      update: { $set: { price: 99 } },
      upsert: true
    }
  },
  {
    deleteMany: {
      filter: { quantityAvailable: 0 }
    }
  }
]);

// Optional final check of the remaining stock records.
db.dishes.find().sort({ id: 1 });
