import { userModel } from "../../database/models/user.model.js";



const signup = async (data)=> { 
    let {name , email , password} = data;
    let existUser = await userModel.findOne({email});
    if (existUser) { 
        return {message: 'user already exists'};
    } 
    let userData = await userModel.create({name , email , password});
    if (userData) {
        
        return {message:"user Added successfully",userData};
    } else { 
        return {message:"can't add user"}
    }
}



const login = async (data) => {
    let {email , password} = data;
    if (!email || !password) { 
        return {message: "email or passowrd are required"};
    } 

    let userData = await userModel.findOne({email});
    
    if (!userData) {
        return {message: "user not found"};
    }
    if (password === userData.password) { 
        return {message: "user logged in successfully",userData};
    } else { 
        return {message: "incorrect password"};
    }
        
};



export { signup , login}