require('dotenv').config();
const app2 = require('./src/app2');
const connectDb = require('./src/db/db');

connectDb();

app2.listen(3000, '0.0.0.0', () => {
  console.log("Server is running on port 3000");
});