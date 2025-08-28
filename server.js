

import express from 'express';
/* import { StatusCodes } from 'http-status-codes'; */
const app = express();
const port = 5000;

app.get('/hello', function(req,res) {
    res.status(200);
    res.send("Hello You!!!");
}
   );
   
   app.listen(port, () => {
       console.log('Go to localhost:${port}');
   });

