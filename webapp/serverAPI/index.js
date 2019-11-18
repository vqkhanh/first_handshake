'use strict';
global.ROOT_PATH = __dirname;
const express = require('express')
const app = express()
const Configs = require('./config/configs.js');
const baseC = require('./controllers/baseC.js');
const framework = require('./lib/framework.js');
const dbconnMyssql = require('./lib/dbconnMysql.js');
var bodyParser = require('body-parser');
var jsonParser = bodyParser.json({ type: 'application/json' });
var rawParser = bodyParser.raw();
var textParser = bodyParser.text({ type: 'text/plain' });
var urlencodedParser = bodyParser.urlencoded({ extended: true })

app.use(urlencodedParser); // support encoded bodies
app.use(jsonParser); // support json encoded bodies
app.use(rawParser);
app.use(textParser);

var pool = dbconnMyssql.getPool();

app.use(function(req, res, next) {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Headers", "Content-Type, appkey, userkey, X-Requested-With");
    res.header("Access-Control-Allow-Methods", "PUT, GET, POST, DELETE, OPTIONS");
    next();
});

app.use(framework({}));
app.use('/api',baseC({}));

app.all('/api*', function(req, res){ 
    //res.setHeader('Content-Type', 'application/json');
    if(!res.resData) res.send('blank');
    res.json(res.resData)
});
app.get('/', function(req, res){ 
    res.send('Hello World!')
});

app.listen(Configs.port, () => console.log('Server app listening on port '+Configs.port));