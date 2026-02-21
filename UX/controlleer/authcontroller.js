const UserModel = require('../models/user');
const bcrypt = require('bcrypt');
const JWT = require('jsonwebtoken');
const SECRET_KEY = '1234';

const signup = async (req,res) => {
    try{
        const {name,email,password} = req.body;
        const user = await UserModel.findOne({email});
        if(user){
            return res.status(409).json({message: "User is already exists,you can login",success: false});
    
        }
        const userModel = new UserModel({name,email,password});
        userModel.password = await bcrypt.hash(password,10);
        await userModel.save();
        res.status(201).json({message: "Signup Suiccessful",success: true})
    }
    catch(err){
        res.status(500).json({message: "internal server error",success: false})
    }
}

const login = async (req,res) => {
    try{
        const {email,password} = req.body;
        const user = await UserModel.findOne({email});
        const errmsg = 'Auth failed email or password is wrong';
        if(!user){
            return res.status(403).json({message: errmsg,success: false});
    
        }
        const ispswdequl = await bcrypt.compare(password,user.password);
        if(!ispswdequl){
            res.status(403).json({message: errmsg,success: false})
        }
        const jwttkn = JWT.sign(
            {email: user.email,id: user.id},
            SECRET_KEY,
            {expiresIn: '24h'}
        )
        res.status(200).json({message: 'LoginSuccessful',success: true,jwttkn,email,name: user.name})
    }
    catch(err){
        res.status(500).json({message: "internal server error",success: false})
    }
}

module.exports = {
    signup,
    login    
};