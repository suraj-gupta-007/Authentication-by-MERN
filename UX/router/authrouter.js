const router = require('express').Router();
const {signup_validation,login_validation} = require('../middleware/authvalidation');
const {signup,login} = require('../controlleer/authcontroller');

router.post('/login',login_validation,login,(req,res)=>{
    res.send('login successful');
});


router.post('/signup',signup_validation,signup,(req,res)=>{
    res.send('signup successful');
});

module.exports = router;