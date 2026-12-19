import express from 'express';

import notesRoutes from './routes/notesRoutes.js';

import { connectDb } from './config/db.js';

import dotenv from 'dotenv';
import rateLimiter from './middleware/rateLimiter.js';
import cors from 'cors';

dotenv.config();

const PORT = process.env.PORT || 5001;

console.log(process.env.MONGO_URI);

const app = express();

app.use(express.json());
app.use(
	cors({
		origin: 'http://localhost:5173',
	}),
);
app.use(rateLimiter);

// app.use((req, res, next) => {
// 	console.log(`req methos is ${req.method} and req url is ${req.url}`);
// 	next();
// });

app.use('/api/notes', notesRoutes);

connectDb().then(() => {
	app.listen(PORT, () => {
		console.log('server started at port', PORT);
	});
});

// mongodb+srv://achyutkumar488_db_user:GWo3T4t4pvYqkQrW@cluster0.zbrzn3p.mongodb.net/
