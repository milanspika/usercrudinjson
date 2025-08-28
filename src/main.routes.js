import express from 'express'
 import { StatusCodes } from 'http-status-codes'; 
const router = express.Router();

router.get('/ping',(req, res) => {
    
             res.status(StatusCodes.ok);
             res.send('OK');
             
             
}); 

export default router;
    

