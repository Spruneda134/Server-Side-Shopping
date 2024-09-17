const express = require('express');
const path = require('path');
const { runInThisContext } = require('vm');

const PORT = 8080;
const static_dir = path.join(__dirname, 'static');

const db = [
    {},

];

const app = express();
app.use(express.static(static_dir));
app.set('view engine', 'ejs');

app.get('/example', (req, res) => {

    res.render('example', {
        x: 2,
        ages: [18, 21, 3, 56, 15]
    });

});



app.listen(PORT, () => console.log("Server is ready in port: " + PORT));