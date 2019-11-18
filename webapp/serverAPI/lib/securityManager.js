const Configs = require(global.ROOT_PATH+'/config/configs.js');
// not cache here
module.exports = class securityManager {
    static validateAppKey(aKey, callback){
        var err = false;
        var result = '';
        /**
         * check sum
         * check tu bien global
         * if ko co thi doc tu file
         */
        callback(err, result);
    }
    static validateUserKey(uKey, callback){
        var err = false;
        var result = '';
        /**
         * check sum
         */
        callback(err, result);
    }
}