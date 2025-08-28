import users from '../data/users.data.js';
import express from 'express';

 /**
 * insert new user
 * @param {Object} details
 * 
 * @returns newUser
 */
const insert = (details) => {
    const newUser = { ...details, id: users.length + 1 }; 
    users.push(newUser);
    return newUser;
};

 /**
 * get user
 * @param {integer} userId
 * 
 * @returns {*|false}
 */

const get = (userId) => {  
   return users.find((user) => (user.id === userId));
        
 
};

 /**
 * get all
 * 
 * 
 * @returns {*}
 */
const getAll = () => {
    return users;
};

 /**
 * update user
 * @param {integer} userId
 * @param {Object} newDetails
 * 
 * @returns {*|false}
 */

const update = (userId, newDetails) => {
    let existingUser = null;
    let userIndex;
    
    users.map((user, index) => {
        if(user.id === userId) {
            existingUser = user;
            userIndex = index;
        }
    });
    
    if(!existingUser) {
        return false;
    }
    const updatedUser = {
                ...existingUser,
                ...newDetails  
    };
    
    users.splice(userIndex, 1, updatedUser);
    
    return updatedUser;
};
 /**
 * remove user
 * @param {integer} userId
 * 
 * @returns {*|false}
 */
const remove = (userId) => {
    
   const removedUser = (user, index) => {
       if(user?.id === userId){
           //remove array element of user
           users.splice(index, 1);
           return true;
       }
       return false;
   };
       
   return users.find(removedUser);
   

   
   
   
   
   
};

export default {
    get,
    getAll,
    update,
    insert,
    remove
};
