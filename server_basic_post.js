const express = require('express');
const path = require('path');

const PORT = 8080;

app = express();
app.use(express.static(path.join(__dirname, 'static')));
app.use(express.urlencoded({extended: false}));
app.set('view engine', 'ejs');

app.get('/form', (req,res) => {
	res.render('form', {
			error: false

	});
});


// will always give an error
app.post('/response/:var1', (req,res) => {

	const name = req.body.name;
    const number = req.body.number;
    const doit = req.body.doit;
    const thingone = req.body.thingone;

	console.log(req.params.var1);
	console.log(req.body.name);

	if (!name || !doit){
		res.render('form', {
			error: "bad error lol"
		});
	}
	else{
		console.log(name + " likes " + number + " and prefers " + thingone);
		res.render('form', {
			error: false
		});
	}


});





app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
