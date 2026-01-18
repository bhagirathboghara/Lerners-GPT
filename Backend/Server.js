import express from 'express';
import 'dotenv/config';
import cors from 'cors';
import mongoose from 'mongoose';
import chatRoutes from './routes/chat.js';

const app = express();
const port = 8080;

app.use(cors());
app.use(express.json());

app.use('/api', chatRoutes);

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB');
    } catch (err) {
        console.log(err);
    }
}

connectDB();