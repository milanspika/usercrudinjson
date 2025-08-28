

import express from 'express';
 import { StatusCodes } from 'http-status-codes'; 
 import userService from './services/user.service.js';

 import { expressYupMiddleware } from 'express-yup-middleware';
 import  { addUser }  from './user.schemas.js';
 import  { updateUser }  from './user.schemas.js';
 import userController from './controllers/user.controller.js';
const router = express.Router();
const port = 5000;



router.use(express.json());

router.get('/ping', function(req,res) {
    res.status(StatusCodes.CREATED);
    res.send("Ok");
}
   );
router.get('/all', userController.getAllUsers);
router.get('/:id', userController.getUser);
router.delete('/:id', userController.removeUser
   );


router.post('/add',expressYupMiddleware({ schemaValidator: addUser, expectedStatusCode: StatusCodes.BAD_REQUEST
    
}) ,userController.addUser);

router.put('/update/:id', expressYupMiddleware({ schemaValidator: updateUser, expectedStatusCode: StatusCodes.BAD_REQUEST
    
}) , userController.updateUser
   );
   
  
  export default router;