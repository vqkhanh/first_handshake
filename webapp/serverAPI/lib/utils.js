const Constants = require(global.ROOT_PATH+'/lib/constants.js');
var Configs = require(global.ROOT_PATH+'/config/configs.js');
var crypto = require('crypto');

module.exports = class Utils {
    static isSet(obj){
        if(typeof obj == 'undefined'){
            return false;
        }
        return true;
    }
    static isEmpty(obj){
        if(obj == Constants.BLANK){
            return true;
        }else{
            return !Utils.isSet(obj);
        }
    }
    static hashUserKey(username){
        var salt = Configs.salt;
        var _time = Date.now();

        var hash = crypto.createHmac('sha256', salt); /** Hashing algorithm sha512 */
        hash.update(username+_time);
        var value = hash.digest('hex');

        return value + '_' + _time;
    }
    static hashPass(password){
        var hash = crypto.createHmac('sha256', 'his');
        hash.update(password);
        var value = hash.digest('hex');

        return value;
    }
    static formatMySQL(date){
        return date.getUTCFullYear() + "-" + Utils.twoDigits(1 + date.getUTCMonth()) + "-" + Utils.twoDigits(date.getUTCDate()) + " " + Utils.twoDigits(date.getUTCHours()) + ":" + Utils.twoDigits(date.getUTCMinutes()) + ":" + Utils.twoDigits(date.getUTCSeconds());
    }
    static twoDigits(d) {
        if(0 <= d && d < 10) return "0" + d.toString();
        if(-10 < d && d < 0) return "-0" + (-1*d).toString();
        return d.toString();
    }
    static addMinutes(date, minutes) {
        return new Date(date.getTime() + minutes*60000);
    }

    static test (obj) {
        if(Configs.debug){
            console.log(obj);
        }
    }
}