# MyShop Product API

A simple product listing and management system with Express API and MySQL database.

## Project Structure

```
xampp-docker/
├── htdocs/
│   └── index.html          # Frontend product listing page
├── api/
│   └── product-apis/       # Express API server
│       ├── server.js       # Main server file
│       ├── db.js          # Database connection
│       ├── seeder.js      # Product seeder
│       ├── package.json   # Dependencies
│       └── .env           # Environment variables
├── mysql/
│   └── data/              # MySQL data directory
└── docker-compose.yml     # Docker configuration
```

## Setup Instructions

### 1. Start Docker Containers

Make sure Docker is running, then start the containers:

```bash
docker-compose up -d
```

This will start:
- Apache/PHP server on port 80
- MySQL database on port 3306
- phpMyAdmin on port 8081

### 2. Install Node.js Dependencies

Navigate to the API folder and install dependencies:

```bash
cd api/product-apis
npm install
```

### 3. Seed the Database

Run the seeder to populate the database with sample products:

```bash
npm run seed
```

### 4. Start the API Server

Start the Express API server:

```bash
npm start
```

Or use nodemon for development:

```bash
npm run dev
```

The API will be available at `http://localhost:3000`

### 5. Access the Application

- **Frontend**: http://localhost (or http://myshop.local if configured)
- **API**: http://localhost:3000/api
- **phpMyAdmin**: http://localhost:8081

## API Endpoints

### Products

- `GET /api/products` - Get all products (supports ?search= and ?category= query params)
- `GET /api/products/:id` - Get single product by ID
- `POST /api/products` - Create new product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product

### Categories

- `GET /api/categories` - Get all unique categories

### Health Check

- `GET /api/health` - Check if API is running

## Database Configuration

The API connects to MySQL with these credentials (from `.env`):

```
DB_HOST=localhost
DB_USER=app
DB_PASSWORD=secret
DB_NAME=app
```

## Features

### Frontend (index.html)
- Product listing with responsive grid layout
- Real-time search functionality
- Category filtering
- Beautiful gradient UI design
- Product cards with images, prices, and stock info
- Mobile-friendly responsive design

### Backend (Express API)
- RESTful API endpoints
- MySQL database integration
- CORS enabled for cross-origin requests
- Error handling
- Database auto-initialization
- Product seeding

## Sample Products

The seeder includes 15 sample products across multiple categories:
- Electronics (laptops, monitors, keyboards, etc.)
- Audio (headphones, speakers)
- Storage (SSDs)
- Accessories (stands, lamps, sleeves, etc.)
- Gaming (mouse pads)

## Development

### Running in Development Mode

```bash
cd api/product-apis
npm run dev
```

This uses nodemon to automatically restart the server when files change.

### Adding More Products

You can add products via:
1. **API** - POST request to `/api/products`
2. **Seeder** - Edit `seeder.js` and run `npm run seed`
3. **phpMyAdmin** - Direct database access at http://localhost:8081

## Troubleshooting

**API can't connect to database:**
- Make sure MySQL container is running: `docker ps`
- Check if port 3306 is available
- Verify credentials in `.env` file

**Frontend shows "Unable to connect to API":**
- Make sure the API server is running on port 3000
- Check browser console for CORS errors
- Verify API_URL in index.html matches your setup

**Port already in use:**
- Change the PORT in `.env` file
- Update API_URL in `index.html` accordingly

## Technologies Used

- **Frontend**: HTML5, CSS3, Vanilla JavaScript (Ajax/Fetch API)
- **Backend**: Node.js, Express.js
- **Database**: MySQL 8.0
- **Docker**: Docker Compose for containerization
