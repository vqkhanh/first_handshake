const Configs = require(global.ROOT_PATH+'/config/configs.js');
var baseModel = require(global.ROOT_PATH+'/models/baseModel.js');
const Utils = require(global.ROOT_PATH+'/lib/utils.js');
const AppDebug = require(ROOT_PATH+'/lib/appDebug.js');

module.exports = class cacheManager {
    static init(dbConn){
        if(Configs.cache_type == 'db'){
            this.dbConn = dbConn;
            var sql = "DELETE FROM `cache` WHERE stime < '"+Utils.formatMySQL(new Date())+"'";
            dbConn.query(sql, function(){});
        }
    }
    static set(key, value, t, callback){
        if(Configs.cache_type == 'db'){
            try{
                var cacheTb = new baseModel(this.dbConn, "cache");
                var obj = {
                    id  : key,
                    cvalue: JSON.stringify(value),
                    ctime: Utils.addMinutes(new Date(), t/60)
                }
                cacheTb.delete(key, function(err,result){
                    if(typeof callback === "function"){
                        cacheTb.insert(obj, callback);
                    }else{
                        cacheTb.insert(obj, function(t){});
                    }
                })
            }catch(ex){
                AppDebug.log(ex);
            }
        }            
    }
    static get(key, callback){
        if(Configs.cache_type == 'db'){
            var cacheTb = new baseModel(this.dbConn, "cache");
            cacheTb.getByKey(key,function(err, result){
                if(err) AppDebug.log(err);
                if(!err && Utils.isSet(result[0])){
                    callback(err, JSON.parse(result[0].cvalue));
                }else{
                    callback(err, {});
                }
            });
        }            
    }
    static delete(key, callback){
        if(Configs.cache_type == 'db'){
            var cacheTb = new baseModel(this.dbConn, "cache");
            if(typeof callback === "function"){
                cacheTb.delete(key,callback);
            }else{
                cacheTb.delete(key,function(t){});
            }
        }            
    }
}