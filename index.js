const express = require('express');
const jwt  = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const cors = require('cors');
const app = express();
const port = 5000;
const dns = require('dns');
const connectDB = require('./db');
const User = require('./models/User');


app.use(express.json());
app.use(cors());
dns.setServers(['8.8.8.8', '8.8.4.4']);


const secretKey = 'ab@124';


app.post('/register' , async(req, res) => {
    const {username, password} = req.body;

    try {
        const existingUser = await User.findOne({username});

        if(existingUser){
            return res.status(400).json({message : 'User already exists'});
        }

        const hasedpassword = await bcrypt.hash(password, 10);

        const newUser = new User({
            username,
            password : hasedpassword
        });

        await newUser.save();

        res.status(201).json({ message: 'Registered successfully' });

    } catch (error) {
        res.status(500).json({message})
    }

})


app.post('/login' , async(req, res) => {
    const {username, password} = req.body;

    try {
        const user = await User.findOne({username});

        if(!user){
            return res.status(401).json({message : 'User not found'});
        }

        const isValidUser = await bcrypt.compare(password, user.password);


        if(!isValidUser){
            return res.json({message : 'Invalid password'});
        }

        const token = jwt.sign({username} , secretKey, {expiresIn : '1h'})

        res.json({token});

    } catch (error) {
        res.status(500).json({message : 'Server error'});
    }
});


async function startServer(){
    await connectDB();
    app.listen(port, () => {
        console.log('Server Running...');
    })
}

startServer();