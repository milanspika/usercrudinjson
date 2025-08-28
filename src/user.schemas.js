import * as yup from 'yup';

const MINIMUM_LENGTH = {
    name: 3,
    city: 3,
    email: 5,
    country: 4
    
           
};
const MAXIMUM_LENGTH = {
    name: 10,
    city: 10,
    email: 15,
    country: 10
          
};



export const addUser = {
    schema: {
    body: {
    yupSchema: yup.object().shape({
            name: yup.string().required().strict().min(MINIMUM_LENGTH.name).max(MAXIMUM_LENGTH.name),
    email: yup.string().email().min(MINIMUM_LENGTH.email).max(MAXIMUM_LENGTH.email),
    city: yup.string().strict().min(MINIMUM_LENGTH.city).max(MAXIMUM_LENGTH.city),
    country: yup.string().strict().min(MINIMUM_LENGTH.country).max(MAXIMUM_LENGTH.country)
    })    
      }
    
}
};
export const updateUser = {
    schema: {
    body: {
    yupSchema: yup.object().shape({
            name: yup.string().required().strict(),
    email: yup.string().email(),
    city: yup.string().strict(),
    country: yup.string().strict()
    })    
      }
    
}
};

