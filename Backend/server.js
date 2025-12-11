require('dotenv').config();
const express = require('express');
const cookieParser = require('cookie-parser');
const cors = require('cors');
const path = require('path')
const userRoute = require('./routes/userRoutes');
const adminRoute = require('./routes/adminRoutes');
const connectDB = require('./config/db');
const errorHandler = require('./middleware/errorHandler')


connectDB();


const app = express();


app.use(cors({ 
  origin: 'http://localhost:5173', 
  credentials: true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"]
 }));
 
app.use(express.json());
app.use(cookieParser());
app.use("/uploads", express.static(path.join(__dirname, "uploads")))

app.use('/api/user', userRoute);
app.use('/api/admin', adminRoute);

app.use(errorHandler)
const PORT = process.env.PORT || 4000;
console.log('port is', PORT)

app.listen(PORT, () => {
  console.log("SERVER RUNNING on http://localhost:4000");
});

