const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5678;

app.use(cors());
app.use(express.json());

const CARS_DATABASE = [
  {
    id: 1,
    name: "Porsche 911 GT3 RS",
    category: "Supercar",
    horsepower: "518 HP",
    topSpeed: "296 km/h",
    price: "$241,300",
    image: "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 2,
    name: "Mercedes-AMG GT Black Series",
    category: "Track Edition",
    horsepower: "720 HP",
    topSpeed: "325 km/h",
    price: "$325,000",
    image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 3,
    name: "Ferrari SF90 Stradale",
    category: "Hypercar",
    horsepower: "986 HP",
    topSpeed: "340 km/h",
    price: "$516,000",
    image: "https://images.unsplash.com/photo-1592198084033-aade902d1aae?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 4,
    name: "BMW M4 Competition",
    category: "Sports Coupe",
    horsepower: "503 HP",
    topSpeed: "290 km/h",
    price: "$82,200",
    image: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 5,
    name: "Audi R8 V10 Performance",
    category: "Supercar",
    horsepower: "602 HP",
    topSpeed: "331 km/h",
    price: "$158,600",
    image: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 6,
    name: "Lamborghini Huracán Evo",
    category: "Supercar",
    horsepower: "631 HP",
    topSpeed: "325 km/h",
    price: "$261,274",
    image: "https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=800&q=80"
  }
];

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'UP', service: 'Butcher-Cars Backend API' });
});

app.get('/api/cars', (req, res) => {
  res.json({
    environment: process.env.NODE_ENV || 'production',
    clusterNode: process.env.HOSTNAME || 'local-pod',
    count: CARS_DATABASE.length,
    cars: CARS_DATABASE
  });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Butcher-Cars API active on port ${PORT}`);
});