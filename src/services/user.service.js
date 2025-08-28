import userDao from '../models/persistance/user.dao.js';

 /**
 * get user
 * @param {integer} userId
 * 
 * @returns {*}
 */
const getUser = (userId) => {
    return userDao.get(userId);
};
 /**
 * get users
 * @param {integer} userId
 * 
 * @returns {*}
 */
const getAllUsers = () => {
    return userDao.getAll();
};


 /**
 * add user
 * @param {integer} userId
 * 
 * @returns {*}
 */
const addUser = (details) => {
    return userDao.insert(details);
};


 /**
 * update user
 * @param {integer} userId
 * @param {Object} details
 * 
 * @returns {*}
 */
const updateUser = (userId, details) => {
    return userDao.update(userId, details);
};
 /**
 * remove  user
 * @param {integer} userId
 * 
 * @returns {*}
 */
const removeUser = (userId) => {
    return userDao.remove(userId);
};

export default {
        getUser,
        getAllUsers,
        updateUser,
        addUser,
        removeUser
        
        
}