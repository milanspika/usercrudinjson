

import express from 'express';
import helmet from 'helmet';

 import { StatusCodes } from 'http-status-codes'; 

 import userRoutes from './user.routes.js';
 import mainRoutes from './main.routes.js';
const app = express();
const port = 5000;

const STATUS = {
    "SUCCESS" : "OK",
    "FAILURE" : "NO"
    };
    
app.use(helmet());
app.use(express.json());

app.use('/v1', userRoutes);
app.use('/v1', mainRoutes);



   
   app.listen(port, () => {
       console.log(`Go to localhost:${port}`);
   });

