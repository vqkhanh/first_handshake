var express = require('express');
var app = express();

var startHttps = false;
if (startHttps) {
    console.log("Server running https");
    var server = require('https').createServer(options, app);
} else {
    var server = require('http').createServer(app);
}
var bodyParser = require('body-parser');
app.use(express.static('./'));
app.use(express.static('./fonts/'));
app.use(express.static('./dist'));

server.listen(4000);
