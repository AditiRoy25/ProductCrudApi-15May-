const express =
    require('express');

const dotenv =
    require('dotenv');

const connectDB =
    require('./app/config/db');

const errorMiddleware =
    require('./app/middleware/errorMiddleware');


dotenv.config();

connectDB();

const app = express();


// Body Parser
app.use(express.json());


// Routes
app.use(
    '/api/products',
    require('./app/routes/productRoutes')
);


// Error Middleware
app.use(
    errorMiddleware
);


const PORT =
    process.env.PORT || 5001;

app.listen(PORT, () => {

    console.log(
        `Server running on ${PORT}`
    );
});