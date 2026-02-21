const Joi = require('joi');

const signup_validation = (req,res,next)=>{
    const schema = Joi.object({
        name: Joi.string().min(3).max(20).required(),
        email: Joi.string().email().required(),
        password: Joi.string().min(4).max(8).required()
    });
    const {error} = schema.validate(req.body);
    if(error){
        return res.status(400).json({message: "bad request",error});
    }
    next();
} 

const login_validation = (req,res,next)=>{
    const schema = Joi.object({
        email: Joi.string().email().required(),
        password: Joi.string().min(4).max(8).required()
    });
    const {error} = schema.validate(req.body);
    if(error){
        return res.status(400).json({message: "bad request",error});
    }
    next();
} 

module.exports = {signup_validation,login_validation};