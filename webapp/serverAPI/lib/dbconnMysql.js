const mysql = require('mysql');
const Configs = require(global.ROOT_PATH+'/config/configs.js');
const AppDebug = require(global.ROOT_PATH+'/lib/appDebug.js');

module.exports = class dbconnMysql {
    constructor(){
        this.conn = null;
    }

    static getPool(){
        if(dbconnMysql.pool == null){
            dbconnMysql.pool = mysql.createPool(Configs.dbconfig);
            AppDebug.log('get new Pool');
        }
        
        return dbconnMysql.pool;
    }

    static getConn(){
        if(this.conn==null){
            var connection = mysql.createConnection(Configs.dbconfig);
            AppDebug.log('get new Conn');
            connection.connect(function(err) {
                if (err) {
                    console.error('error connecting: ' + err.stack);
                    return;
                }else{
                    console.log('connected as id ' + connection.threadId);
                }
            });
            this.conn = connection;
        }
        return this.conn;
    }

    getConnPool(callback){
        dbconnMysql.getPool().getConnection(function(err, connection){
            callback(err, connection);
        });
    }
    
}