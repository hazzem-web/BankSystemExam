import mongoose from 'mongoose';
import { databaseClusterName, databaseName, databasePassword, databaseUser } from '../../config/env.service.js';

export const databaseConnection = async ()=>{
    const uri = `mongodb+srv://${databaseUser}:${databasePassword}@learn-nodejs.tcuyfse.mongodb.net/${databaseName}?appName=${databaseClusterName}`;
    await mongoose.connect(uri).then(()=>{
        console.log('database connected successfully');
    }).catch((err)=>{
        console.log(err);
    })
};