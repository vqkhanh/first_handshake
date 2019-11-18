var winston = require('winston');
const Configs = require(ROOT_PATH+'/config/configs.js');

var path = ROOT_PATH+"/logs/";
var filename = "log.log";
if (Configs.log_path){
    path =ROOT_PATH + Configs.log_path
}
var logger = new (winston.Logger)({
    transports: [
        new (winston.transports.File)({
            name: 'info-file',
            filename: path+'info-'+filename,
            level: 'info',
            json : false,
            maxsize: 5242880,
            maxFiles: 5
        }),
        new (winston.transports.File)({
            name: 'debug-file',
            filename: path+'debug-'+filename,
            handleExceptions: true,
            level: 'debug',
            json : false,
            maxsize: 5242880,
            maxFiles: 5
        }),
        new (winston.transports.File)({
            name: 'error-file',
            filename: path+'error-'+filename,
            handleExceptions: true,
            level: 'error',
            json : false,
            maxsize: 5242880,
            maxFiles: 5
        })
    ]
});

logger.stream = {
    write: function(message, encoding){
        logger.info(message);
    }
};

// info, debug, error
logger.level = 'info';

logger.cli();
module.exports = logger;
