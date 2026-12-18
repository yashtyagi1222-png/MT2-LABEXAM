# MT2-LABEXAM — Campus Canteen Ordering Application

Full Stack Development: Web Designing Workshop-3, Semester 3  
Technology: Node.js, Express.js and MongoDB

## Project structure

```text
MT2-LABEXAM/
├── package.json
├── .gitignore
├── README.md
├── expressApp.js
├── canteen.mongodb.js
└── screenshots/
    └── .gitkeep
```

## Requirements

- Node.js and npm
- MongoDB Server with `mongosh` (for Part B)
- Postman (recommended for testing API requests)

## Part A — Run the Express API

1. Open a terminal in this project folder.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the server:

   ```bash
   npm start
   ```

4. The terminal should display:

   ```text
   Express Server running at http://localhost:5000
   ```

5. Open `http://localhost:5000/` and `http://localhost:5000/timings` in a browser.

### API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/` | Canteen welcome page (HTML) |
| GET | `/timings` | Canteen serving hours (HTML) |
| GET | `/dishes` | Get all dishes |
| GET | `/dishes?category=Snacks` | Filter dishes by category |
| GET | `/dishes/:id` | Get one dish |
| POST | `/dishes` | Add a dish |
| PUT | `/dishes/:id` | Update a dish without changing its ID |
| DELETE | `/dishes/:id` | Delete a dish |

### Sample POST body

Choose **Body → raw → JSON** in Postman:

```json
{
  "id": 4,
  "name": "Poha",
  "cuisine": "Indian",
  "category": "Breakfast",
  "price": 40,
  "quantityAvailable": 18
}
```

Expected success status: `201 Created`.

### Sample PUT body

```json
{
  "name": "Updated Veg Burger",
  "price": 95,
  "quantityAvailable": 25
}
```

Use `PUT http://localhost:5000/dishes/1`.

## Part B — Run MongoDB queries

1. Start MongoDB.
2. Open `mongosh`.
3. Run the commands from `canteen.mongodb.js` in order.
4. Run the initial `insertMany()` setup only once. If you need a fresh practice run, reset the `canteenDB.dishes` collection first.
5. Q5 through Q9 are included in the same file, with Q9 using one ordered `bulkWrite()` call.

## Screenshots for submission

Save your own screenshots in the `screenshots/` folder. The exam instructions ask for:
- Running server
- Welcome and timings HTML pages
- Postman GET, POST, PUT and DELETE requests
- One error response
- Output of each MongoDB query

A `.gitkeep` file is included so the empty screenshots folder is retained in Git. 