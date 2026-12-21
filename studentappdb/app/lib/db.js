// import mysql from "mysql2/promise";

// const pool=mysql.createPool({
//     host:"localhost",
//     user:"root",
//     password:"root",
//     database:"studentappdb",
//     waitForConnections:true,
//     connectionLimit:10
// });

// export default pool;


import mysql from "mysql2/promise";



const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,

  waitForConnections: true,
  connectionLimit: 10,

  ssl: {
    rejectUnauthorized: false
  }
});

export default pool;

