const AppDebug = require(global.ROOT_PATH+'/lib/appDebug.js');
var dbconnMyssql = require(global.ROOT_PATH+'/lib/dbconnMysql.js');

module.exports = class baseModel{
    constructor(db, table, key="id"){
        this.db = db;
        this.table = table;
        this.key = key;
        this.selFields = '*';
        this.joinTb = '';
    }
    /**
     * set fields are using in select (first, find, paging)
     * @param {* String list fields or Array fields} fields 
     */
    selectFields(fields){
        if(typeof fields === 'array'){
            this.selFields = '';
            for (var i = 0; i < fields.length; i++) { 
                this.selFields += "`"+fields[i] + "`,";
            }
            if(this.selFields != ""){
                this.selFields = this.selFields.slice(0, -1);
            }else{
                this.selFields = '*';
            }
        }else{
            this.selFields = fields;
        }
    }
    /**
     * set join table of select (first, find, paging)
     * @param {* table name} _table 
     * @param {* join condition} _join 
     * @param {* type of join (left, right, inner)} _type 
     */
    join(_table, _join, _type){
        this.joinTb += " "+_type +" JOIN "+_table+" ON "+_join+" ";
    }

    /**
     * get record by primary key
     * @param {* primary key (id) value of the record} key 
     */
    getByKeyAsync(key) {
        return new Promise((resolve, reject) => {
            var sql = "SELECT "+this.selFields+" FROM `"+this.table +"`"+this.joinTb+" WHERE `"+this.key+"`='"+key+"'";
            this.db.query(sql, function(err, result){
                if(err){ AppDebug.log(err); reject(err); return;}
                resolve(result);
            });
        })
    }
    /**
     * get record by primary key
     * @param {* primary key (id) value of the record} key 
     * @param {* function (err, result)} callback 
     */
    getByKey(key, callback) {
        var sql = "SELECT "+this.selFields+" FROM `"+this.table +"`"+this.joinTb+" WHERE `"+this.key+"`='"+key+"'";
        this.db.query(sql, function(err, result){
            if(err) AppDebug.log(err);
            callback(err, result);
        });
    }

    /**
     * insert the object (one record) to the table
     * @param {* value of one record} obj 
     */
    insertAsync(obj) {
        return new Promise((resolve, reject) => {
            var sql = "INSERT INTO `"+this.table+"` SET ?";
            this.db.query(sql, obj, function(err, result){
                if(err){ AppDebug.log(err); reject(err); return;}
                resolve(result);
            });
        })
    }
    /**
     * insert the object (one record) to the table
     * @param {* value of one record} obj 
     * @param {* function (err, result)} callback 
     */
    insert(obj, callback) {
        var sql = "INSERT INTO `"+this.table+"` SET ?";
        this.db.query(sql, obj, function(err, result){
            if(err) AppDebug.log(err);
            callback(err, result);
        });
    }

    /**
     * insert all records of array objects to the table
     * @param {* array objects (list records)} objs 
     */
    insertAllAsync(objs) {
        return new Promise((resolve, reject) => {
            var fields = "";
            var obj = objs[0];
            for(var k in obj){
                fields += k + ",";
            }
            if(fields != "") fields = fields.slice(0, -1);
            var objsArray = [];
            for(var i=0; i<objs.length; i++){
                var objArray = [];
                var obj = objs[i];
                for(var k in obj){
                    objArray.push(obj[k]);
                }
                objsArray.push(objArray);
            }
            var sql = "INSERT INTO `"+this.table+"` ("+fields+") VALUES ?";
            this.db.query(sql, [objsArray], function(err, result){
                if(err){ AppDebug.log(err); reject(err); return;}
                resolve(result);
            });
        })
    }
    /**
     * insert all records of array objects to the table
     * @param {* array objects (list records)} objs 
     * @param {* function (err, result)} callback 
     */
    insertAll(objs, callback) {
        var fields = "";
        var obj = objs[0];
        for(var k in obj){
            fields += k + ",";
        }
        if(fields != "") fields = fields.slice(0, -1);
        var objsArray = [];
        for(var i=0; i<objs.length; i++){
            var objArray = [];
            var obj = objs[i];
            for(var k in obj){
                objArray.push(obj[k]);
            }
            objsArray.push(objArray);
        }
        var sql = "INSERT INTO `"+this.table+"` ("+fields+") VALUES ?";
        this.db.query(sql, [objsArray], function(err, result){
            if(err) AppDebug.log(err);
            callback(err, result);
        });
    }

    /**
     * update the object (one record) to the table
     * @param {* the object (one record)} obj 
     * @param {* array condition to update, for handle multi update} conds 
     */
    updateAsync(obj, conds) {
        return new Promise((resolve, reject) => {
            var where = '';
            for (var k in conds){
                if (typeof conds[k] !== 'function') {
                    var dk = k.toLowerCase();
                    if(dk.indexOf(">")>0 || dk.indexOf("<")>0 || dk.indexOf("=")>0 || dk.indexOf("like")>0){
                        where += " AND " + k + " '" + conds[k]+"'";
                    }else{
                        where += " AND `" + k + "`= '" + conds[k]+"'";
                    }
                }
            }
            var sql = "UPDATE `"+this.table+"` SET ? WHERE `"+this.key+"`= ? " + where;

            this.db.query(sql, [obj,obj[this.key]], function(err, result){
                if(err){ AppDebug.log(err); reject(err); return; }
                if(result.affectedRows == 0){
                    err = 'No match';
                    reject(err);
                }else{
                    resolve(result);
                }
            });
        })
    }
    /**
     * update the object (one record) to the table
     * @param {* the object (one record)} obj 
     * @param {* array condition to update, for handle multi update} conds 
     * @param {* function (err, result)} callback 
     */
    update(obj, conds, callback) {
        var where = '';
        for (var k in conds){
            if (typeof conds[k] !== 'function') {
                var dk = k.toLowerCase();
                if(dk.indexOf(">")>0 || dk.indexOf("<")>0 || dk.indexOf("=")>0 || dk.indexOf("like")>0){
                    where += " AND " + k + " '" + conds[k]+"'";
                }else{
                    where += " AND `" + k + "`= '" + conds[k]+"'";
                }
            }
        }
        var sql = "UPDATE `"+this.table+"` SET ? WHERE `"+this.key+"`= ? " + where;

        this.db.query(sql, [obj,obj[this.key]], function(err, result){
            if(err){ AppDebug.log(err);
            }else if(result.affectedRows == 0) err = 'No match';
            callback(err, result);
        });
    }

    /**
     * delete the record by key value
     * @param {* primary key (id) value of the record} key 
     */
    deleteAsync(key) {
        return new Promise((resolve, reject) => {
            var sql = "DELETE from `"+this.table+"` WHERE `"+this.key+"`= ?";

            this.db.query(sql, [key], function(err, result){
                if(err){ AppDebug.log(err); reject(err); return;}
                resolve(result);
            });
        })
    }
    /**
     * delete the record by key value
     * @param {* primary key (id) value of the record} key 
     * @param {* function (err, result)} callback 
     */
    delete(key, callback) {
        var sql = "DELETE from `"+this.table+"` WHERE `"+this.key+"`= ?";

        this.db.query(sql, [key], function(err, result){
            if(err) AppDebug.log(err);
            callback(err, result);
        });
    }

    /**
     * delete all record by array keys value
     * @param {* array of keys value} keys 
     */
    deleteAllAsync(keys) {
        return new Promise((resolve, reject) => {
            var sql = "DELETE from `"+this.table+"` WHERE (`"+this.key+"`) IN (?)";

            this.db.query(sql, [keys], function(err, result){
                if(err){ AppDebug.log(err); reject(err); return;}
                resolve(result);
            });
        })
    }
    /**
     * delete all record by array keys value
     * @param {* array of keys value} keys 
     * @param {* function (err, result)} callback 
     */
    deleteAll(keys, callback) {
        var sql = "DELETE from `"+this.table+"` WHERE (`"+this.key+"`) IN (?)";

        this.db.query(sql, [keys], function(err, result){
            if(err) AppDebug.log(err);
            callback(err, result);
        });
    }

    /**
     * find the first record by array condition
     * @param {* array of condition} conds 
     */
    firstAsync(conds) {
        var t=this;
        return new Promise((resolve, reject) => {
            t.find(conds, [], function(err, result){
                if(err){ AppDebug.log(err); reject(err); return;}
                if(result[0]){
                    resolve(result[0]);
                }else{
                    resolve(result);
                }
            });
        })
    }
    /**
     * find the first record by array condition
     * @param {* array of condition} conds 
     * @param {* function (err, result)} callback 
     */
    first(conds, callback) {
        this.find(conds, [], function(err, result){
            if(result[0]){
                callback(err, result[0]);
            }else{
                callback(err, result);
            }
        });
    }

    /**
     * find all record by array condition
     * @param {* array of condition} arr 
     * @param {* array orderby} orders 
     */
    findAsync(conds, orders) {
        var t = this;
        return new Promise((resolve, reject) => {
            var where = ' WHERE 1';
            for (var k in conds){
                if (typeof conds[k] !== 'function') {
                    var dk = k.toLowerCase();
                    if(dk.indexOf(">")>0 || dk.indexOf("<")>0 || dk.indexOf("=")>0 || dk.indexOf("like")>0){
                        where += " AND " + k + " '" + conds[k]+"'";
                    }else{
                        where += " AND " + k + "= '" + conds[k]+"'";
                    }
                }
            }
            var order_by = '';
            for(k in orders){
                order_by += k + " " + orders[k] + ",";
            }
            if(order_by != ''){
                order_by = order_by.slice(0, -1);
                order_by = ' ORDER BY ' + order_by; 
            }

            var sql = "SELECT "+t.selFields+" FROM `"+t.table +"`"+t.joinTb + where + order_by;

            t.db.query(sql, function(err, result){
                if(err){ AppDebug.log(err); reject(err); return;}
                resolve(result);
            });
        })
    }
    /**
     * find all record by array condition
     * @param {* array of condition} arr 
     * @param {* array orderby} orders 
     * @param {* function (err, result)} callback 
     */
    find(conds, orders, callback) {
        var where = ' WHERE 1';
        for (var k in conds){
            if (typeof conds[k] !== 'function') {
                var dk = k.toLowerCase();
                if(dk.indexOf(">")>0 || dk.indexOf("<")>0 || dk.indexOf("=")>0 || dk.indexOf("like")>0){
                    where += " AND " + k + " '" + conds[k]+"'";
                }else{
                    where += " AND " + k + "= '" + conds[k]+"'";
                }
            }
        }
        var order_by = '';
        for(k in orders){
            order_by += k + " " + orders[k] + ",";
        }
        if(order_by != ''){
            order_by = order_by.slice(0, -1);
            order_by = ' ORDER BY ' + order_by; 
        }

        var sql = "SELECT "+this.selFields+" FROM `"+this.table +"`"+this.joinTb + where + order_by;

        this.db.query(sql, function(err, result){
            if(err) AppDebug.log(err);
            callback(err, result);
        });
    }

    /**
     * find and paging 
     * @param {* array of condition} conds 
     * @param {* array orderby} orders 
     * @param {* page number of result} page 
     * @param {* row (record) per page} row_per_page 
     */
    pagingAsync(conds, orders, page, row_per_page) {
        var t = this;
        return new Promise((resolve, reject) => {
            var where = ' WHERE 1';
            for (var k in conds){
                if (typeof conds[k] !== 'function') {
                    var dk = k.toLowerCase();
                    if(dk.indexOf(">")>0 || dk.indexOf("<")>0 || dk.indexOf("=")>0 || dk.indexOf("like")>0){
                        where += " AND " + k + " '" + conds[k]+"'";
                    }else{
                        where += " AND " + k + "= '" + conds[k]+"'";
                    }
                }
            }
            var total_record = 0;
            var sql_c = "SELECT COUNT(*) as r_count FROM `"+this.table+"`" + t.joinTb + where;
            t.db.query(sql_c, function(err, result){
                if(err){ 
                    AppDebug.log(err);
                    reject(err);
                }else{
                    total_record = result[0].r_count;
                    var limit = '';
                    if(total_record>row_per_page){
                        if(page<1){
                            page = 1;
                        }else if(page*row_per_page>total_record){
                            page = parseInt((total_record-1)/row_per_page) + 1;
                        }
                        var start = (page-1)*row_per_page;
                        //var end = start +
                        limit = ' LIMIT '+ row_per_page + ' OFFSET ' + start;
                    }else{
                        page = 1;
                    }
                    var paging = {};
                    paging.current_page = page;
                    paging.row_per_page = row_per_page;
                    paging.total_record = total_record;
                    var order_by = '';
                    for(k in orders){
                        order_by += k + " " + orders[k] + ",";
                    }
                    if(order_by != ''){
                        order_by = order_by.slice(0, -1);
                        order_by = ' ORDER BY ' + order_by; 
                    }
            
                    var sql = "SELECT "+t.selFields+" FROM `"+t.table+"`"+t.joinTb + where + order_by + limit;
                    t.db.query(sql, function(err, result){
                        if(err){ AppDebug.log(err); reject(err); return;}
                        var data = {
                            data_list : result,
                            paging : paging
                        };
                        resolve(data);
                    });
                }
            });
        })
    }
    /**
     * find and paging 
     * @param {* array of condition} conds 
     * @param {* array orderby} orders 
     * @param {* page number of result} page 
     * @param {* row (record) per page} row_per_page 
     * @param {* function(err, result)} callback 
     */
    paging(conds, orders, page, row_per_page, callback) {
        var where = ' WHERE 1';
        for (var k in conds){
            if (typeof conds[k] !== 'function') {
                var dk = k.toLowerCase();
                if(dk.indexOf(">")>0 || dk.indexOf("<")>0 || dk.indexOf("=")>0 || dk.indexOf("like")>0){
                    where += " AND " + k + " '" + conds[k]+"'";
                }else{
                    where += " AND " + k + "= '" + conds[k]+"'";
                }
            }
        }
        var total_record = 0;
        var sql_c = "SELECT COUNT(*) as r_count FROM `"+this.table+"`" + where;
        var t = this;
        this.query(sql_c, function(err, result){
            if(err){ 
                AppDebug.log(err);
            }else{
                total_record = result[0].r_count;
                var limit = '';
                if(total_record>row_per_page){
                    if(page<1){
                        page = 1;
                    }else if(page*row_per_page>total_record){
                        page = parseInt((total_record-1)/row_per_page) + 1;
                    }
                    var start = (page-1)*row_per_page;
                    //var end = start +
                    limit = ' LIMIT '+ row_per_page + ' OFFSET ' + start;
                }else{
                    page = 1;
                }
                var paging = {};
                paging.current_page = page;
                paging.row_per_page = row_per_page;
                paging.total_record = total_record;
                var order_by = '';
                for(k in orders){
                    order_by += k + " " + orders[k] + ",";
                }
                if(order_by != ''){
                    order_by = order_by.slice(0, -1);
                    order_by = ' ORDER BY ' + order_by; 
                }
        
                var sql = "SELECT "+t.selFields+" FROM `"+t.table+"`"+t.joinTb + where + order_by + limit;
        
                t.db.query(sql, function(err, result){
                    if(err) AppDebug.log(err);
                    var data = {
                        data_list : result,
                        paging : paging
                    };
                    callback(err, data);
                });
            }
        });
    }

    /**
     * query
     * @param {* sql statement} sql 
     */
    queryAsync(sql) {
        return new Promise((resolve, reject) => {
            this.db.query(sql, function(err, result){
                if(err){ AppDebug.log(err); reject(err); return;}
                resolve(result);
            });
        })
    }
    /**
     * query with param
     * @param {* sql statement} sql 
     * @param {* param of statement} param 
     */
    queryParam(sql, param, callback) {
        return new Promise((resolve, reject) => {
                this.db.query(sql, param, function(err, result){
                if(err){ AppDebug.log(err); reject(err); return;}
                resolve(result);
            });
        })
    }

}