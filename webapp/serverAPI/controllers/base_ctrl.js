const Constants = require(ROOT_PATH+'/lib/constants.js');
const Utils = require(ROOT_PATH+'/lib/utils.js');
const AppDebug = require(ROOT_PATH+'/lib/appDebug.js');

module.exports = class base_ctrl {
    beforeFilter(db, req, res, next, session){
        AppDebug.log('beforFilter base_ctrl');
        this.db = db;
        this.next = next;
        this.res = res;
        this.req = req;
        this.session = session;
    }
    responeData(data, success, code, msg){
        this.res.resData = {
            "success": success,
            "error": {
                "code": code,
                "message": msg },
            "data": data
        };

        AppDebug.log('===============End Request===============');
        //global.conn.release();
        this.db.release();
        this.next();
    }

    hasPermission(per){
        AppDebug.log('check Permission');
        var acls = this.session.acls;
        if(acls.user_id == Constants.allow_uid){
            return true;
        }else{
            if(!Utils.isSet(per)){
                var path = this.req.path;
                path = path.substr(1);
                var _ctrlSt = Constants.BLANK;
                var methodSt = Constants.BLANK;
                if(path.indexOf(Constants.SLASH)>0){
                    _ctrlSt = path.substr(0, path.indexOf(Constants.SLASH));
                    path = path.substr(path.indexOf(Constants.SLASH)+1);
                    if(path.indexOf(Constants.SLASH)>0){
                        methodSt = path.substr(0, path.indexOf(Constants.SLASH));
                        path = path.substr(path.indexOf(Constants.SLASH));
                    }else{
                        methodSt = path;
                    }    
                }else{
                    _ctrlSt = path;
                }
                per = _ctrlSt + Constants.SLASH + methodSt;
            }

            if(acls.action_names && acls.action_names.indexOf(per)>=0){
                return true;
            }else{
                return false;
            }
        }
    }
}
