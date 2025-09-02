const User = require("../models/userModel");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const {registerValidate, loginValidate} = require("./validate");

class UserController {

    static SALT_ROUNDS = 10;

    async register(req, res) {

        const {error} = registerValidate(req.body);

        if(error){
            return res.status(400).send(error.message);
        }

        const selectedUser = await User.findOne({email: req.body.email});

        if (selectedUser){
            return res.status(400).send("Email already exists!");
        }

        const user = new User({
            name: req.body.name,
            email: req.body.email,
            password: bcrypt.hashSync(req.body.password, UserController.SALT_ROUNDS)
        });

        try{
            const savedUser = await user.save();
            res.status(200).send(savedUser);
        }catch(error){
            res.status(400).send(error);
        }
    };

    async login(req, res) {

        const {error} = loginValidate(req.body);

        if(error){
            return res.status(400).send(error.message);
        }

        const selectedUser = await User.findOne({email: req.body.email});

        if (!selectedUser){
            return res.status(400).send("Email or password incorrect!");
        }

        const passwordAndUserMatch = bcrypt.compareSync(req.body.password, selectedUser.password);
        if (!passwordAndUserMatch){
            return res.status(400).send("Email or password incorrect!");
        }

        const token = jwt.sign({_id: selectedUser._id, email: selectedUser.email, admin: selectedUser.admin}, process.env.TOKEN_SECRET, { expiresIn: '1d' });

        res.header("token-authorization", token);
        res.status(200).send("User logged in!");

    };
}

module.exports = new UserController();