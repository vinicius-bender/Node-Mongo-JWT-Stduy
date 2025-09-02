const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController")

router.get("/", authController.admin, (req, res) => {
    if (!req.user.admin){
        return res.status(401).send("Not admin: Access Denied!"); 
    }
    res.send("Rota admin acessada com sucesso!"); //É aqui que o Next() no controller cai/chama
});

router.get("/free", authController.admin, (req, res) => {
    res.send("Dado só pode ser visto por quem está logado!"); //É aqui que o Next() no controller cai/chama
});

module.exports = router;