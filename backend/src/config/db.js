import mongoose from 'mongoose';

export const connectDb = async () => {
	try {
		await mongoose.connect(process.env.MONGO_URI);
		console.log('SUCCESSFULLY CONNECTED TO MONGODB!');
	} catch (error) {
		console.error('FAILED CONNECTING TO DB', error);
		process.exit(1); //exit with failure 0 means exit wiith success
	}
};
