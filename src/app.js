const express = require('express');
const app = express();
const path = require('path');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');
dotenv.config();
const mongoose = require('mongoose');



app.use('/static', express.static(path.join(__dirname,'..', 'public')));

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('connected to mongodb'))
    .catch((err) => console.log('failed to connect to mongodb', err));



const userschema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    bloodGroup: {
        type: String,
        required: true
    },
    dateOfBirth: {
        type: Date,
        required: true
    },
    phone: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    fathersName: {
        type: String,
        required: true
    },
    address: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true
    }
});
const User = mongoose.model('User', userschema);

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.set('view engine', 'ejs');

app.get('/', (req, res) => {
    res.render("form");
});
app.post('/submit', async (req, res) => {
    try {
        const { name, bloodGroup, dateOfBirth, phone, email,
            fathersName, address, password } = req.body;
        if (!name || !bloodGroup || !dateOfBirth || !phone || !email || !fathersName || !address || !password) {
            return res.status(400).send('All fields are required.');
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({
            name,
            bloodGroup,
            dateOfBirth,
            phone,
            email,
            fathersName,
            address,
            password: hashedPassword
        });
        await newUser.save();
        console.log('saved to db:', newUser);
        // res.send('Form submitted successfully!');
        res.redirect('/login');
        
    } catch (error) {
        console.log(error);
        res.status(500).send('An error occurred while submitting the form.');
    }
})
app.get('/login', (req, res) => {
    res.render("login");
})
app.post('/login', async (req, res) => {
    try {
        const { identifier, password } = req.body;

        if (!identifier || !password) {
            return res.status(400).send('All fields are required.');
        }

        const user = await User.findOne({ $or: [{ email: identifier }, { phone: identifier }] });
        if (!user) {
            return res.status(400).send('Invalid credentials.');
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).send('Invalid credentials.');
        }
        res.redirect('/home');

    }catch (error) {
        console.log(error);
        res.status(500).send('An error occurred during login.');
    }
});
app.get('/home',(req,res)=>{
    res.render("home");
})
const port = process.env.PORT || 3000;
app.listen(port, () => {
    console.log(`server is running on port ${port}`);
})