import dotenv from 'dotenv';

dotenv.config();

const config = {
    port: process.env.PORT,
    mongodb: {
        uri: process.env.MONGO_URI
    }
};


export default config;