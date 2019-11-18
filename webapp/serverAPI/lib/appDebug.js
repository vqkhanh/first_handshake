var Configs = require(global.ROOT_PATH + '/config/configs.js');

module.exports = class AppDebug {
    constructor(){

    }

    static log (obj) {
        if(Configs.debug){
            console.log(obj);
        }
    }
}
