import mysql from "mysql2/promise";

const pool=mysql.createPool({
    host:"localhost",
    user:"root",
    password:"root",
    database:"studentappdb",
    waitForConnections:true,
    connectionLimit:10
});

export default pool;