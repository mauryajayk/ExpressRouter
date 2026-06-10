const express = require('express');

const app = express();

const shopRoutes = require('./routes/shop');

app.use(express.json());

// Use Router
app.use(shopRoutes);

app.listen(4000, () => {
    console.log('Server is running on port 4000');
    
})