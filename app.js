import 'dotenv/config';

import express from 'express'; //import express from node_modules
const app = express(); //
const port = process.env.PORT ?? 8080
app.use(express.json());

//Routers
import healthRouter from './routers/healthR.js';
app.use(healthRouter);
import authRouter from './routers/authR.js';
app.use(authRouter);
import calendarRouter from './routers/calendarR.js';
app.use(calendarRouter);

app.listen(port, (error) => {
    if (error) {
        console.log("Failed to start server: ", error.message);
    }
    console.log("Server is running in port: ", port);
});