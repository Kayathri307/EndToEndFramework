import dotenv from 'dotenv';
const env = process.env.TEST_ENV || 'qa';
dotenv.config({ path: `./configs/${env}.env` });

export const config = {
    baseURL: process.env.BASE_URL,
    username: process.env.APP_USERNAME || process.env.USERNAME,
    password: process.env.APP_PASSWORD || process.env.PASSWORD
};
