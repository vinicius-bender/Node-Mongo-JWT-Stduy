const joi = require("@hapi/joi");

const registerValidate = (data) => {
    const Schema = Joi.object({
        name: Joi.string().required().min(3).max(50),
        email: Joi.string().required().min(3).max(50),
        password: Joi.string().required().min(6).max(50),
    });

    return Schema.validate(data);
}

const loginValidate = (data) => {
    const Schema = Joi.object({
        email: Joi.string().required().min(3).max(50),
        password: Joi.string().required().min(6).max(50),
    });

    return Schema.validate(data);
}

module.exports.registerValidate = registerValidate;
module.exports.loginValidate = loginValidate;