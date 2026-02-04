import { Router } from "express";
import { deposit, getUserBalance, getUserTransactions, withdraw } from "./transaction.service.js";

const router = Router();


router.post('/deposit', async (req,res)=>{
    let depositedData = await deposit(req.body);
    res.json(depositedData);
})

router.post('/withdraw', async (req,res)=>{
    let withdrawedData = await withdraw(req.body);
    res.json(withdrawedData);
})


router.get('/balance/:userId', async(req,res)=>{
    let { userId } = req.params;
    let userBalance = await getUserBalance(userId);
    res.json(userBalance);
})


router.get('/transactions/:userId', async(req,res)=>{
    let { userId } = req.params ;
    let userTransactions = await getUserTransactions(userId);
    res.json(userTransactions);
})


export default router;