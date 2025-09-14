// written below by Steven Starovoitov/N01363509

const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

// for the requests
app.use((req, next) => {
    console.log(req.url);
    next();
});

// this will handle the home pg
app.get('/', (res) => {
    fs.readFile(path.join(__dirname, 'index.html'), (err, data) => {
        if (err) {
            res.status(500).send('Error loading index.html');
        } else {
            res.setHeader('Content-Type', 'text/html');
            res.send(data);
        }
    });
});

// handles about pg
app.get('/about', (res) => {
    fs.readFile(path.join(__dirname, 'about.html'), (err, data) => {
        if (err) {
            res.status(500).send('Error loading about.html');
        } else {
            res.setHeader('Content-Type', 'text/html');
            res.send(data);
        }
    });
});

// handles contact pg
app.get('/contact', (res) => {
    fs.readFile(path.join(__dirname, 'contact.html'), (err, data) => {
        if (err) {
            res.status(500).send('Error loading contact.html');
        } else {
            res.setHeader('Content-Type', 'text/html');
            res.send(data);
        }
    });
});

// if theres a 404, this will appear
app.use((res) => {
    res.status(404).send('404 - Page Not Found');
});

// for the server
app.listen(PORT, () => {
    console.log(`Now running on http://localhost:${PORT}`);
});