import { transactionModel } from "../../database/models/transaction.model.js";
import { userModel } from "../../database/models/user.model.js";

const deposit = async (data)=> { 
    let { userId , amount } = data;
    let userData = await userModel.findById(userId);
    if(!userData) { 
        return {message: "user not found"};
    }
    userData.balance += amount;
    await userData.save();
    let balanceAfter = userData.balance;

    let depositedData = await transactionModel.create({ userId , type:'deposit' , amount , balanceAfter});

    if (depositedData) { 
        return {message: 'deposit created successfully' , depositedData}
    } else { 
        return {message: "can't perform deposit operation" }
    }

}



const withdraw = async (data)=> { 
    let { userId , amount } = data;
    let userData = await userModel.findById(userId);
    if(!userData) { 
        return {message: "user not found"};
    }
    if (userData.balance < amount) { 
        return {message: 'insufficient balance please deposit more money'};
    }
    userData.balance -= amount;
    await userData.save();
    let balanceAfter = userData.balance

    let withdrawedData = await transactionModel.create({ userId , type:'withdraw' , amount , balanceAfter});

    if (withdrawedData) { 
        return {message: 'withdraw created successfully' , withdrawedData}
    } else { 
        return {message: "can't perform withdraw operation" }
    }

}




const getUserBalance = async (userId)=> { 
    let userData = await userModel.findById(userId).select("name email balance -_id");
    if (!userData) { 
        return {message: 'user not found'};
    }
    return {message: 'user data', userData};
    
}



const getUserTransactions = async (userId)=> { 
    let userData = await userModel.findById(userId).select('-password');
    if (!userData) { 
        return {message: 'user not found'};
    }

    let userTransactions = await transactionModel.find({userId}).populate('userId','-password -_id -__v').sort({createdAt:-1}).select('-__v');
    if(userTransactions.length == 0) { 
        return {message: 'No transactions for this user'}
    }

    return {message: "All user transactions", userTransactions};
}




export { deposit , withdraw , getUserBalance , getUserTransactions }