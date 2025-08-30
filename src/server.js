

import express from 'express';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import compression from 'compression';

 import { StatusCodes } from 'http-status-codes'; 

 import userRoutes from './user.routes.js';
 import mainRoutes from './main.routes.js';
 
 
const app = express();

const port = 5000;
const limiter = rateLimit({
    windowsMs: 60 * 100, //1min
    max: 10 //100 requsets
});

const STATUS = {
    "SUCCESS" : "OK",
    "FAILURE" : "NO"
    };
    
app.use(helmet());
app.use(limiter);
app.use(express.json());

app.use(compression());
app.use('/v1', userRoutes);
app.use('/v1', mainRoutes);



   
   app.listen(port, () => {
       console.log(`Go to localhost:${port}`);
   });

