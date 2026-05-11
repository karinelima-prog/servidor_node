const express = require("express");

const app = express();


const PORT = 3000;


app.get("/", (req, res) => {

    res.send("Bem-vindo ao servidor com Express! Missão 2 concluída.");

});

app.get("/perfil", (req, res) => {

    res.json({
        nome: "Karine Oliveira de Lima",
        turma: "Sua Turma Aqui"
    });

});

app.use((req, res) => {

    res.status(404).send("Ops! Caminho não encontrado.");

});

app.listen(PORT, () => {

    console.log(`Servidor Express rodando em http://localhost:${PORT}`);

});