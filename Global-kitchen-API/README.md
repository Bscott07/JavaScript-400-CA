# The Global Kitchen API

## Tech Stack

- **Runtime:** Node.js (v18 or higher)
- **Framework:** Express.js
- **Database:** MongoDB with Mongoose ODM
- **Configuration:** dotenv for environment variables

## Features

- ✅ Create new recipes (POST /recipes)
- ✅ Get all recipes (GET /recipes)
- ✅ Filter recipes by category (GET /recipes?category=Dinner)
- ✅ Get single recipe (GET /recipes/:id)
- ✅ Update recipe fields (PATCH /recipes/:id)
- ✅ Delete recipe (DELETE /recipes/:id)
- ✅ Global error handling with 404 responses
- ✅ MongoDB schema validation with proper BSON types

## Installation & Setup

1. Clone the repository:
   ```bash
   git clone [https://github.com/TayuDidier/Global-kitchen-API]
   cd global-kitchen-api
   ```
