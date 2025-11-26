import express, { NextFunction, Request, Response } from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv'
import { error } from 'console';
import productRouter from './routes/product.route';
dotenv.config()

// Create server
const app = express();

// Middleware
app.use(express.json());

// Routes
app.use('/products', productRouter)
app.get('/', (req: Request, res: Response) => {
  res.status(200).send("Server is running!")
})

// Fallback / 404
app.use((req: Request, res: Response, next: NextFunction) => {
  res.status(404).send("Invalid route!")
})


// Connect to MongoDB and Start Server
const PORT = process.env.PORT || 3000;
const CNN_STRING = process.env.DATABASE_URI

if(!CNN_STRING){
  throw error
}

mongoose
  .connect(CNN_STRING,{dbName:'store'})
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => console.log(`Server is running on http://localhost:${PORT}`));
  })
  .catch((err) => console.error('Failed to connect to MongoDB', err));