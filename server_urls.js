const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');

const PORT = 8080;
const static_dir = path.join(__dirname, 'static');


const app = express();
app.use(express.static(static_dir));
app.set('view engine', 'ejs');

app.use(bodyParser.urlencoded({ extended: true }));

const db = {
    stuff: [
        {id: 100, title: 'colors', values: ['yellow', 'blue', 'green', 'black', 'red']},
        {id: 101, title: 'animals', values: ['bird', 'weasel', 'bat', 'stork', 'hippo']},
        {id: 102, title: 'quotes', values: ['none shall pass', 'what is...your favorite color?', 'and the Lord did grin']},
    ]
 };

 const db2 = {
    things: [
        {
            pic: 'https://cdn.shopify.com/s/files/1/0471/8329/8726/articles/shutterstock_1985641697_1500x.jpg?v=1627418389',
            name: 'Best Friend',
            price: '$12.34',
            desc: 'Occasionally rabid, but always there for you.',
            reviews: [
                { reviewer: 'Salvador', review: 'HELP! Theyre chewing through thhshshssseasv nevr mnd u go away al gud her yum yum yum' },
                { reviewer: 'Paul', review: 'ugly.' }
            ]
        },
        {
            pic: 'http://smartshopbuy.com/images/HomeDecorations/taylor-big-chair.jpg',
            name: 'Big Chair',
            price: '$56.78',
            desc: 'A big, comfy chair. Great for sitting, also laying down if you are very small.',
            reviews: [
                { reviewer: 'Alan', review: 'I get a new one of these every week! Theyre great!' },
                { reviewer: 'Aaron', review: 'super ugly' }
            ]
        },
        {
            pic: 'http://upload.wikimedia.org/wikipedia/commons/e/e1/Gaoliang_Bridge.JPG',
            name: 'Cool Bridge',
            price: '$20,000.00',
            desc: 'Slightly used, in great condition. Price does not include shipping.',
            reviews: [
                { reviewer: 'Robert', review: 'Thought about getting one of these for my room for some time.' },
                { reviewer: 'Erick', review: 'pocket change.' }
            ]
        }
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

// app.get('/list/:i', (req, res) => {

//     console.log("they asked for list " + req.params.i);

//     const id = parseInt(req.paramas.id);

//     let item = null;
//     for(let elt of db.stuff){
//         if(elt.id === req.params.i){
//             console.log("set");
//             item = elt;
//             break;
//         }
//     }

//     res.render('list', {
//     item,
//     ite: req.params.i

//  });
// });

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

app.post('/item_view/:i', (req, res) => {
    const ite3 = req.params.i;
    const name = req.body.name;
    const rev = req.body.number;

    console.log("Name:" + name);

        const item = db2.things[ite3];

        if (!name || !rev) {
            res.render('item_view', {
                items2: db2.things,
                ite2: ite3,
                error: "bad input lol."
            });
        } else {
            item.reviews.push({ reviewer: name, review: rev });

            res.redirect(`/item_view/${ite3}`);
        }

});


app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
