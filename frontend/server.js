const express = require('express');
const axios = require('axios');
const path = require('path');

const app = express();
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.render('form', { error: null });
});

app.post('/submit', async (req, res) => {
    try {
        const { name, email } = req.body;
        if (!name || !email) throw new Error("All fields required");

        // Send data to Flask backend using Docker service name
        await axios.post('http://backend:5000/submit', { name, email });
        res.redirect('/success');
    } catch (err) {
        res.render('form', { error: err.message });
    }
});

app.get('/success', (req, res) => {
    res.send("Data submitted successfully");
});

app.listen(3000, () => console.log('Frontend listening on port 3000'));