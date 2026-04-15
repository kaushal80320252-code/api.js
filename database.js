const mysql = require("mysql2");

const database = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Kaushal@#12",   
  database: "image_upload",
  port: 3307
});

database.connect((err) => {
  if (err) {
    console.log("Database connection failed:", err);
  } else {
    console.log("MySQL Connected succssfully...");
  }
});

module.exports = database;
