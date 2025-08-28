 import { StatusCodes } from 'http-status-codes'; 
 import userService from '../services/user.service.js';
 
 const STATUS = {
    "SUCCESS" : "OK",
    "FAILURE" : "NO"
    };
 
 
 /**
 * addUser
 * @param req
 * @param res
 * @returns *
 */
 
const addUser = (req, res) => {
  const { body:user } = req;   // <-- just take body

    if (!user.name) {
        return res.status(StatusCodes.BAD_REQUEST).send({
            status: STATUS.FAILURE,
            message: "Name is required"
        });
    }

    const addedUser = userService.addUser(user);

    return res.status(StatusCodes.CREATED).send({
        status: STATUS.SUCCESS,
        addedUser
    });
};

 /**
 * updateUser
 * @param req
 * @param res
 * @returns *
 */

const updateUser = function(req,res) {
    
   
    const { body:user } = req;
    const id = parseInt(req.params.id, 10);
    
    const updatedUser = userService.updateUser(id, user);
    
    
    if(updatedUser) {
    
        return res.status(StatusCodes.CREATED).send({
        status: STATUS.SUCCESS,
        message: updatedUser
    });
    } else {

      return res.status(StatusCodes.BAD_REQUEST).send({
              status: STATUS.FAILURE,
              message: `User ${id} is not found`
          }); 
    };
    
    
    
 

    
};
 /**
 * removeUser
 * @param req
 * @param res
 * @returns *
 */
const removeUser = function(req,res) {
    const { params } = req;
     const id = parseInt(params.id);

    const user = userService.getUser(id);

  if(user) {
      
      userService.removeUser(id);
      
       return res.status(StatusCodes.OK).send({
         status: STATUS.SUCCESS,
         message: `User ${id} has been deleted`
     });
    }
         else {
           return res.status(StatusCodes.OK).send( {
         status: STATUS.FAILURE,
         message: 'FAILURE DELETING USER'   
     });         
             
             
        
    
    }
  
   return res.status(StatusCodes.NOT_FOUND);
  

};
 /**
 * getUser
 * @param req
 * @param res
 * @returns *
 */
const getUser = function(req,res) {
    
  const id = parseInt(req.params.id);
  const user = userService.getUser(id);
  
  if(user) {
     
        return res.status(StatusCodes.OK).send(
                {
          status: STATUS.SUCCESS,
          data: user
      }
     );
    }
  
   return res.status(StatusCodes.NOT_FOUND);
  

};
 /**
 * getAllUsers
 * @param req
 * @param res
 * @returns *
 */
const getAllUsers = function(req,res) {
    
  const users = userService.getAllUsers();
  
  if(users.length) {
      return res.status(StatusCodes.OK).send(users);
  }
  
  return res.status(StatusCodes.NOT_FOUND).send(
          {
          status: STATUS.FAILURE,
          message: 'No users found'
      });
};



export default {
        addUser,
        updateUser,
        removeUser,
        getUser,
        getAllUsers
}