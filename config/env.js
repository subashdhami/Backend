const dotenv = require('dotenv');
dotenv.config();
const SMTP_USER=process.env.SMTP_USER;
const SMTP_PASS=process.env.SMTP_PASS;
const SECTRTE_KEY=process.env.SECTRTE_KEY;
const DB_NAME=process.env.DB_NAME;
const Db_USER=process.env.Db_USER;
const Db_PASS=process.env.Db_PASS;
const Db_HOST=process.env.Db_HOST;
const Db_PORT=process.env.Db_PORT;
module.exports = {
    SMTP_USER,
    SMTP_PASS,
    SECTRTE_KEY,
    DB_NAME,
    Db_USER,
    Db_PASS,
    Db_HOST,
    Db_PORT
}