import express from "express";

const app = express();
const PORT = 5000;
const CANTEEN_NAME = "Campus Canteen";
const SERVING_HOURS = "Monday to Saturday, 8:00 AM to 6:00 PM";

let dishes = [
  {
    id: 1,
    name: "Veg Burger",
    cuisine: "Western",
    category: "Snacks",
    price: 90,
    quantityAvailable: 20
  },
  {
    id: 2,
    name: "Paneer Wrap",
    cuisine: "Indian",
    category: "Snacks",
    price: 120,
    quantityAvailable: 0
  },
  {
    id: 3,
    name: "Masala Dosa",
    cuisine: "South Indian",
    category: "Breakfast",
    price: 80,
    quantityAvailable: 15
  }
];

// Log every incoming request.
app.use((req, res, next) => {
  console.log(`${req.method} ${req.originalUrl}`);
  next();
});

app.use(express.json());

// Q1: HTML responses
app.get("/", (req, res) => {
  res.status(200).send(`
    <!DOCTYPE html>
    <html>
      <head><title>${CANTEEN_NAME}</title></head>
      <body>
        <h1>Welcome to ${CANTEEN_NAME}!</h1>
        <p>Fresh food, served with care.</p>
      </body>
    </html>
  `);
});

app.get("/timings", (req, res) => {
  res.status(200).send(`
    <!DOCTYPE html>
    <html>
      <head><title>Canteen Timings</title></head>
      <body>
        <h1>${CANTEEN_NAME}</h1>
        <p>Serving hours: ${SERVING_HOURS}</p>
      </body>
    </html>
  `);
});

// Q2: Read dishes
app.get("/dishes", (req, res) => {
  const { category } = req.query;
  const result = category
    ? dishes.filter(dish => dish.category.toLowerCase() === String(category).toLowerCase())
    : dishes;

  res.status(200).json(result);
});

app.get("/dishes/:id", (req, res) => {
  const dish = dishes.find(item => item.id === Number(req.params.id));

  if (!dish) {
    return res.status(404).json({ message: "Dish not found" });
  }

  return res.status(200).json(dish);
});

// Q3: Add a dish
app.post("/dishes", (req, res) => {
  const { id, name, cuisine, category, price, quantityAvailable } = req.body ?? {};
  const requiredFields = [id, name, cuisine, category, price, quantityAvailable];

  if (
    requiredFields.some(value => value === undefined || value === null || value === "") ||
    !Number.isFinite(Number(price)) ||
    Number(price) <= 0
  ) {
    return res.status(400).json({
      message: "All fields are required and price must be a positive number"
    });
  }

  if (dishes.some(dish => dish.id === Number(id))) {
    return res.status(409).json({ message: "A dish with this id already exists" });
  }

  const newDish = {
    id: Number(id),
    name: String(name),
    cuisine: String(cuisine),
    category: String(category),
    price: Number(price),
    quantityAvailable: Number(quantityAvailable)
  };

  dishes.push(newDish);
  return res.status(201).json({
    message: "Dish added successfully",
    dish: newDish
  });
});

// Update dish details without changing its id.
app.put("/dishes/:id", (req, res) => {
  const dish = dishes.find(item => item.id === Number(req.params.id));

  if (!dish) {
    return res.status(404).json({ message: "Dish not found" });
  }

  const { id, ...updates } = req.body ?? {};
  if (updates.price !== undefined &&
      (!Number.isFinite(Number(updates.price)) || Number(updates.price) <= 0)) {
    return res.status(400).json({ message: "Price must be a positive number" });
  }

  Object.assign(dish, updates);
  if (updates.price !== undefined) dish.price = Number(updates.price);
  if (updates.quantityAvailable !== undefined) {
    dish.quantityAvailable = Number(updates.quantityAvailable);
  }

  return res.status(200).json({
    message: "Dish updated successfully",
    dish
  });
});

// Delete a dish.
app.delete("/dishes/:id", (req, res) => {
  const index = dishes.findIndex(item => item.id === Number(req.params.id));

  if (index === -1) {
    return res.status(404).json({ message: "Dish not found" });
  }

  const [deletedDish] = dishes.splice(index, 1);
  return res.status(200).json({
    message: "Dish deleted successfully",
    dish: deletedDish
  });
});

// Q4: Unknown routes return JSON 404.
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// Error middleware: malformed JSON -> 400; other errors -> 500.
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({ message: "Invalid JSON in request body" });
  }

  console.error(err);
  return res.status(500).json({ message: "Internal server error" });
});

app.listen(PORT, () => {
  console.log(`Express Server running at http://localhost:${PORT}`);
});
