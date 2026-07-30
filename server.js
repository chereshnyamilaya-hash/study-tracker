import express from 'express';
import mongoose from 'mongoose';
import config from "./src/configuration/config.js";
import DatabaseConnectionError from "./src/errors/subjectLayer/dataBaseConnectError.js";
import errorHandler from "./src/middlewares/error.middleware.js";


const app = express();

app.use(express.json());

//todo routes


app.use(errorHandler)


const connectDB = async () => {
    try {
        await mongoose.connect(config.mongodb.uri);
        console.log('Connected to MongoDB');
    } catch (e) {
        throw new DatabaseConnectionError('Failed connecting to MongoDB',
            {cause: e}
        )
    }
}

async function startServer() {

    try {
        await connectDB();
        app.listen(config.port, () => {
            console.log(`Server running on port ${config.port}`);
        });
    } catch (e) {
        console.error(`${e.name}: ${e.message}`);

        if (e.cause) {
            console.error('Original error:', e.cause);
        }

        console.error('Shutting down...');

        process.exit(1);

    }
}

startServer()
