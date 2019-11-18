const Constants = require(ROOT_PATH+'/lib/constants.js');
const Utils = require(ROOT_PATH+'/lib/utils.js');
const AppDebug = require(ROOT_PATH+'/lib/appDebug.js');
const cacheManager = require(ROOT_PATH+'/lib/cacheManager.js');
const base_ctrl = require(ROOT_PATH+'/controllers/base_ctrl.js');
const logger = require(ROOT_PATH+'/lib/logger.js');
var baseModel = require(ROOT_PATH+'/models/baseModel.js');
// var MongoClient = require('mongodb').MongoClient;
// var url = "mongodb://localhost:27017/mydb";
const MongoClient = require('mongodb').MongoClient;
const assert = require('assert');
const url = 'mongodb://localhost:27017';
const dbName = 'myproject';

module.exports = class user_ctrl extends base_ctrl {
    beforeFilter(db, req, res, next, session){
        super.beforeFilter(db, req, res, next, session);
    }
    index () { 
        var data = {
        };
        // TODO:
        logger.info('', this.constructor.name+".index");
        this.responeData(data, true, 200, "success");
    }
 
    login_1 () {
        var t = this;
        var data = {};

        
        // var url = 'mongodb://localhost:27017/test'
        // var conn = MongoClient.connect(url, function(err, db) {
        //     var adminDb = db.admin();
        //     adminDb.serverStatus(function(err, info) {
        //         console.log(info.version);
        //     })
        // })
        try {
            // console.log("MongoClient=",MongoClient)
            // MongoClient.connect(url,  {useUnifiedTopology: true, useNewUrlParser: true}, function(err, db) {
            //     if (err) throw err;
            //     console.log("Database created!");
            //     db.close();
            //     t.responeData(data, true, 200, "success");
            //     return;
            // });

            // const MongoClient = require('mongodb').MongoClient;
            // const assert = require('assert');
            
            // Connection URL
            // const url = 'mongodb://localhost:27017';
            
            // Database Name
            // const dbName = 'myproject';
            
            // Use connect method to connect to the server
            MongoClient.connect(url, {useUnifiedTopology: true, useNewUrlParser: true}, function(err, client) {
            assert.equal(null, err);
            console.log("Connected successfully to server");
            
            const dbo = client.db(dbName);

            
            // dbo.createCollection("customers", function(err, res) {
            //     if (err) throw err;
            //     console.log("Collection created!",res);
            //     // db.close();

            //     client.close();
            //     return t.responeData(data, true, 200, "success");
            //   });

            var myobj = { name: "Company Inc", address: "Highway 37" };
            dbo.collection("customers").insertOne(myobj, function(err, res) {
                if (err) throw err;
                console.log("1 document inserted",res.insertedId);
                     
                client.close();
                return t.responeData(data, true, 200, "success");
              });

            });


        } catch (err) {
            logger.error(err, this.constructor.name + ".login");
            return t.responeData([], false, 300, "Error can not load data!");
        }

        // if(Utils.isEmpty(this.req.body.username) || Utils.isEmpty(this.req.body.password)){
        //     this.responeData(data, false, 301, "fail");
        //     return;
        // }
        // var u = new userModel(t.db);
        // var cond = [];
        // cond["username"]  = this.req.body.username;
        // var pass = this.req.body.password.trim();
        // //cond["password"]  = Utils.hashPass(this.req.body.password);  
        
        // AppDebug.log(pass);
        // u.firstAsync(cond).then(result =>{
        //     data.uinfo = result;
        //     if(Utils.isSet(data.uinfo) && Utils.isSet(data.uinfo.username)){
        //         AppDebug.log(result);
        //         // check new pass
        //         if(Utils.isEmpty(result.password2)){
        //             result.password2 = Utils.hashPass(pass);
        //             //result.password = 'pass2';
        //             u.updateAsync(result, cond).then(result=>{})
        //         }else if(result.password2 != Utils.hashPass(pass)){
        //             t.responeData(data, false, 301, "wrong username or password");
        //             return;
        //         }
        //         var uKey  = Utils.hashUserKey(data.uinfo.username);
        //         data.uinfo.password = Constants.BLANK;
        //         delete data.uinfo.password;
        //         delete data.uinfo.password2;
        //         data.security = {
        //             secret : uKey
        //         }
        //         var uSession = {
        //             id: uKey,
        //             uinfo : data.uinfo
        //             // add more if need
        //         };
        //         cacheManager.set(uKey, uSession, 15*60, function(){
        //             t.responeData(data, true, 200, "success");
        //         });
        //     }else{
        //         t.responeData(data, false, 301, "wrong username or password");
        //     }
        // }).catch(err =>{
        //     t.responeData(data, false, 302, "wrong username or password");
        // })

        // logger.info(this.req.body.username, this.constructor.name+".login");
    }

    login_2 () {
        var t = this;
        var data = {};
        try {
            MongoClient.connect(url, {useUnifiedTopology: true, useNewUrlParser: true}, function(err, client) {
            assert.equal(null, err);
            console.log("Connected successfully to server");
            
            const dbo = client.db(dbName);

            var myobj = [
                { name: 'John', address: 'Highway 71'},
                { name: 'Peter', address: 'Lowstreet 4'},
                { name: 'Amy', address: 'Apple st 652'},
                { name: 'Hannah', address: 'Mountain 21'},
                { name: 'Michael', address: 'Valley 345'},
                { name: 'Sandy', address: 'Ocean blvd 2'},
                { name: 'Betty', address: 'Green Grass 1'},
                { name: 'Richard', address: 'Sky st 331'},
                { name: 'Susan', address: 'One way 98'},
                { name: 'Vicky', address: 'Yellow Garden 2'},
                { name: 'Ben', address: 'Park Lane 38'},
                { name: 'William', address: 'Central st 954'},
                { name: 'Chuck', address: 'Main Road 989'},
                { name: 'Viola', address: 'Sideway 1633'}
              ];

            dbo.collection("customers").insertMany(myobj, function(err, res) {
                if (err) throw err;
                console.log("Number of documents inserted: " + res.insertedCount);
                     
                client.close();
                return t.responeData(data, true, 200, "success");
              });

            });


        } catch (err) {
            logger.error(err, this.constructor.name + ".login");
            return t.responeData([], false, 300, "Error can not load data!");
        }
    }

    login () {
        var t = this;
        var data = {};
        try {
            MongoClient.connect(url, {useUnifiedTopology: true, useNewUrlParser: true}, function(err, client) {
            assert.equal(null, err);
            console.log("Connected successfully to server");
            
            const dbo = client.db(dbName);

            var myobj = [
                { name: 'John', address: 'Highway 71'},
                { name: 'Peter', address: 'Lowstreet 4'},
                { name: 'Amy', address: 'Apple st 652'},
                { name: 'Hannah', address: 'Mountain 21'},
                { name: 'Michael', address: 'Valley 345'},
                { name: 'Sandy', address: 'Ocean blvd 2'},
                { name: 'Betty', address: 'Green Grass 1'},
                { name: 'Richard', address: 'Sky st 331'},
                { name: 'Susan', address: 'One way 98'},
                { name: 'Vicky', address: 'Yellow Garden 2'},
                { name: 'Ben', address: 'Park Lane 38'},
                { name: 'William', address: 'Central st 954'},
                { name: 'Chuck', address: 'Main Road 989'},
                { name: 'Viola', address: 'Sideway 1633'}
              ];

            dbo.collection("customers").insertMany(myobj, function(err, res) {
                if (err) throw err;
                console.log("Number of documents inserted: " + res.insertedCount);
                     
                client.close();
                return t.responeData(data, true, 200, "success");
              });

            });


        } catch (err) {
            logger.error(err, this.constructor.name + ".login");
            return t.responeData([], false, 300, "Error can not load data!");
        }
    }


    logout () {
        var data = {};
        if(this.session.id){
            cacheManager.delete(this.session.id);
        }
        this.responeData(data, true, 200, "success");
    }
    save () {
        var data = this.req.body;
        var t = this;
        if(!this.hasPermission('user_management')){
            return this.responeData(data, false, 1005, "Access denined!");
        }
        if(!data || !data.username){
            t.responeData(data, false, 300, "Lỗi dữ liệu gởi");
            return;
        }
        AppDebug.log(data);
        var u = new userModel(t.db);
        if(!data.user_id){
            if(data.password){
                data.password2 = Utils.hashPass(data.password);
                data.password = 'pass2';
            }
            u.insertAsync(data).then(result =>{
                t.responeData(result, true, 200, "success");
            })
            .catch(err =>{
                this.responeData(data, false, 300, "không thể insert");
            })
        }else{
            if(data.password){
                data.password2 = Utils.hashPass(data.password);
            }
            delete data.password;  // not update pass1
            delete data.username;  // not change username
            u.updateAsync(data).then(result =>{
                t.responeData(result, true, 200, "success");
            })
            .catch(err =>{
                this.responeData(data, false, 300, "không thể update");
            })
        }
    }
    find () {
        var t = this;
        var data = {};
        if(!this.hasPermission('user_management')){
            return this.responeData(data, false, 1005, "Access denined!");
        }
        var page = this.req.body.page || 1;
        var u = new userModel(t.db);
        var cond = [];
        if(!Utils.isEmpty(t.req.body.department_id)){
            cond['e.department_id'] = t.req.body.department_id;
        }
        if(!Utils.isEmpty(t.req.body.acl_group_id)){
            cond['user.acl_group_id'] = t.req.body.acl_group_id;
        }
        if(!Utils.isEmpty(t.req.body.username)){
            cond['username LIKE'] = t.req.body.username + '%';
        }
        if(Utils.isSet(t.req.body.enable)){
            cond['user.enable'] = t.req.body.enable;
        }
        
        var orderby = [];
        orderby['username']  = 'DESC';
        u.join('employee as e', 'user.person_id = e.person_id', 'left');
        var e_field = ',e.name, e.email, e.phone_number, e.gender, e.employee_code';
        u.selectFields("user_id, username, color, nickname, photo_url, user.person_id, user.room_id, user.acl_group_id, user.enable" + e_field);
        u.pagingAsync(cond, orderby, page, Constants.ROW_PER_PAGE).then(result => {
            data = result;
            t.responeData(data, true, 200, "success");
        })
        .catch(err => {
            t.responeData(data, false, 301, "fail");
        })
    }

    load_acl () {
        var data = {};
        var t = this;
        if(t.session.acls && t.session.acls.user_id){
            AppDebug.log('acl from cache');
            return t.responeData(t.session.acls, true, 200, "success");
        }else if(!Utils.isSet(t.session.uinfo)){
            AppDebug.log('Not session');
            return t.responeData(t.session.uinfo, false, 400, "fail");
        }
        var user = t.session.uinfo;
        var action_ids = [];
        var action_names = [];
        if(user.user_id != 1){ // the first user no need
            var user_action_model = new baseModel(this.db, 'acl_user_action_map', 'id');
            var cond = [];
            cond['user_id'] = user.user_id;
            var order = [];
            user_action_model.selectFields(['acl_action_id, acl_action.url']);
            user_action_model.join("acl_action", "acl_user_action_map.acl_action_id=acl_action.id","left")
            user_action_model.findAsync(cond, order).then(result =>{
                for(var k in result){
                    action_ids.push(result[k].acl_action_id)
                    action_names.push(result[k].url)
                }
                data = {
                    user_id : user.user_id,
                    action_ids : action_ids,
                    action_names: action_names
                }
                t.session.acls = data;
                //AppDebug.log(t.session);
                cacheManager.set(t.session.id, t.session, 35*60*60);  // callback no need
                
                t.responeData(data, true, 200, "success");
            })
            .catch(err => {
                t.responeData(data, false, 1002, "System error!");
            })
        }else{
            data = {
                user_id : user.user_id,
                action_ids : action_ids,
                action_names: action_names
            }
            t.session.acls = data;
            cacheManager.set(t.session.id, t.session, 35*60*60); // callback no need
            
            t.responeData(data, true, 200, "success");
        } 
    }
}