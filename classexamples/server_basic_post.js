const express = require('express');
const path = require('path');

const PORT = 8080;

app = express();
app.use(express.static(path.join(__dirname, 'static')));
app.use(express.urlencoded({extended: false}));
app.set('view engine', 'ejs');

app.get('/form', async (req,res) => {
	res.render('form');
});






app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
