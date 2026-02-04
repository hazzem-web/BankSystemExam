import { Router } from "express";
import { login, signup } from "./user.service.js";

const router = Router();

router.post('/signup', async (req,res)=>{
    let userData = await signup(req.body);
    res.json(userData);
})


router.post('/login', async (req,res)=>{
    let userData = await login(req.body);
    res.json(userData);
})

export default router;