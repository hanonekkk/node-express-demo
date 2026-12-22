
const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();

// Logowanie aktywności użytkowników
app.use((req, res, next) => {
    console.log(req.method, req.url);
    next();
});

// Ukrywanie tajnego pliku
app.use((req, res, next) => {
    req.hidden = "tajny.html";
    next();
});

// Trasa główna – wyświetlanie publicznych plików z katalogu www
app.get("/", (req, res) => {
    const files = fs.readdirSync(
        path.join(__dirname, "www")
    ).filter(f => f !== req.hidden);

    res.send(`
        <h1>Pliki w /www</h1>
        <ul>
            ${files.map(f =>
                `<li><a href="/${f}" target="_blank">${f}</a></li>`
            ).join("")}
        </ul>
    `);
});

// Udostępnianie plików
app.use(express.static(path.join(__dirname, "www")));

app.listen(3000, () => {
    console.log("Serwer działa na http://localhost:3000");
});