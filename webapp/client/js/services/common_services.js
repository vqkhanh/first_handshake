angular.module("app").factory ('AppRequest',function ($http) {
    
    var Post = function (uri, $rootScope,data,callback) {
        $rootScope.sysError = false;
        Configs.headerReq.userkey = $rootScope.$userkey;
        if(!checkReqData($rootScope, data)) return;
        if(Configs.mockup){
            res = setMockupRes();
            callback(res);
            return;
        }
        $http({
            method : "POST",
            url : Configs.apiEndPoint + uri,
            data : data,
            headers : Configs.headerReq,
        }).then(function Success(res) {
            AppDebug.log(uri);
            AppDebug.log(res.data);
            if(checkResData($rootScope,res)) callback(res.data);
        },function Fail(res) {
            AppDebug.log('System error...'+Configs.apiEndPoint + uri);
            $rootScope.sysError = true;
            $rootScope.sysErrorMsg = 'Can not connect to server';
            AppDebug.log(res);
        });
    }
    var Get = function (uri, $rootScope, callback) {
        $rootScope.sysError = false;
        Configs.headerReq.userkey = $rootScope.$userkey;
        if(Configs.mockup){
            res = setMockupRes();
            callback(res);
            return;
        }
        $http({
            method : "GET",
            url : Configs.apiEndPoint + uri,
            headers : Configs.headerReq,
        }).then(function Success(res) {
            AppDebug.log(uri);
            AppDebug.log(res.data);
            if(checkResData($rootScope,res)) callback(res.data);
        },function Fail(res) {
            AppDebug.log('System error...'+Configs.apiEndPoint + uri);
            $rootScope.sysError = true;
            $rootScope.sysErrorMsg = 'Can not connect to server';
            AppDebug.log(res);
        });
    }
    var Delete = function (uri, $rootScope,data,callback) {
        $rootScope.sysError = false;
        Configs.headerReq.userkey = $rootScope.$userkey;
        if(!checkReqData($rootScope, data)) return;
        if(Configs.mockup){
            res = setMockupRes();
            callback(res);
            return;
        }
        $http({
            method : "DELETE",
            url : Configs.apiEndPoint + uri,
            data : data,
            headers : Configs.headerReq,
        }).then(function Success(res) {
            AppDebug.log(uri);
            AppDebug.log(res.data);
            if(checkResData($rootScope,res)) callback(res.data);
        },function Fail(res) {
            AppDebug.log('System error...'+Configs.apiEndPoint + uri);
            $rootScope.sysError = true;
            $rootScope.sysErrorMsg = 'Can not connect to server';
            AppDebug.log(res);
        });
    }

    /* private functions */
    /**
     * check format data
     * @param {*} $rootScope 
     * @param {*} data 
     */
    function checkReqData($rootScope, data){
        if(typeof(data) !== 'object'){
            $rootScope.sysError = true;
            $rootScope.sysErrorMsg = 'Data must be Object';
            return false;
        }

        return true;
    }
    /**
     * check format reponse
     * @param {*} res 
     */
    function checkResData($rootScope, res){
        var data = res.data;
        if(typeof(data) !== 'object'){
            $rootScope.sysError = true;
            $rootScope.sysErrorMsg = 'Respone data must be Object';
            AppDebug.log(res);
            return false;
        }else if(!data.success && data.error && data.error.code>1000){
            AppDebug.log(res);
            $rootScope.sysError = true;
            $rootScope.sysErrorMsg = data.error.message;
            return false;
        }

        return true;
    }
    function setMockupRes(){
        return {
            "success": Configs.mockupSuccess,
            "error": {
                "code": 200,
                "message": "success"
            },
            "data": {}
        };
    }

    return {
        Post : Post,
        Get : Get
    }
});