const express = require('express');
const path = require('path');

const PORT = 8080;
const static_dir = path.join(__dirname, 'static');

const app = express();
app.use(express.static(static_dir));
app.set('view engine', 'ejs');

const db = {
    stuff: [
        {id: 100, title: 'colors', values: ['yellow', 'blue', 'green', 'black', 'red']},
        {id: 101, title: 'animals', values: ['bird', 'weasel', 'bat', 'stork', 'hippo']},
        {id: 102, title: 'quotes', values: ['none shall pass', 'what is...your favorite color?', 'and the Lord did grin']},
    ]
 };

 const db2 = {
    things: [
        {pic: 'https://cdn.shopify.com/s/files/1/0471/8329/8726/articles/shutterstock_1985641697_1500x.jpg?v=1627418389', name: 'Best Friend', price: '$12.34', desc: 'Occasionally rabid, but always there for you.'},
        {pic: 'http://smartshopbuy.com/images/HomeDecorations/taylor-big-chair.jpg', name: 'Big Chair', price: '$56.78', desc: 'A big, comfy chair. Great for sitting, also laying down if you are very small.'},
        {pic: 'http://upload.wikimedia.org/wikipedia/commons/e/e1/Gaoliang_Bridge.JPG', name: 'Cool Bridge', price: '$20,000.00', desc: 'Slightly used, in great condition. Price does not include shipping.'},
       
    ]
 };
 
 app.get('/main', (req, res) => {
    res.render('main', {
    items: db.stuff

 });
});

app.get('/list/:i', (req, res) => {

    console.log("they asked for list " + req.params.i);

    res.render('list', {
    items: db.stuff,
    ite: req.params.i

 });
});

app.get('/items', (req, res) => {
    res.render('items', {
    desc: db2.things

 });
});

app.get('/item_view/:i', (req, res) => {
    res.render('item_view', {
    items2: db2.things,
    ite2: req.params.i
    

 });
});

app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
