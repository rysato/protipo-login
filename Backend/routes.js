const express = require('express');
const routes = express.Router();
const user = {
    id: 1,
    name: 'Lucas',
    email: 'contato@bitloop.com.br',
    password: '123456'
};

routes.post('/login', (req, res) => {
    const { email, password } = req.body;

    if (email === user.email && password === user.password) {
        return res.status(200).json(user);
    }

    return res.status(401).json({ message: 'Credenciais inválidas' });
});

module.exports = routes;