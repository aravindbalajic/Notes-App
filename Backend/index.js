const express = require('express');
const notes = require('./data/notes');
const dotenv = require('dotenv');
const connectDB = require('./models/db');
const cors = require('cors');
const path = require('path');

const userRoute = require('./routes/userRoute');
const noteRoute = require('./routes/noteRoute');

dotenv.config();
connectDB();

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

// API routes
app.use('/user', userRoute);
app.use('/notes', noteRoute);

// Serve React frontend (production build)
const __dirname1 = path.resolve();

app.use(express.static(path.join(__dirname1, '/public')));

app.get('*', (req, res) => {
  res.sendFile(path.resolve(__dirname1, 'public', 'index.html'));
});

// Basic API route (optional)
app.get('/api', (req, res) => {
  res.send(notes);
  console.log("Hello Backend");
});

const PORT = process.env.PORT || 6001;
app.listen(PORT, () => {
  console.log(`✅ Server started and running on port: ${PORT}`);
});
