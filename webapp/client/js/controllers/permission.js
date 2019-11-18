
angular.module('app')
.controller('permissionCnt', function permissionCnt($scope,$rootScope,AppRequest,$location, $http, $mdDialog) {
    init(this);

    
    $scope.changePermission = function(action){
        if(action.on){
            add_action(action);
        }else{
            del_action(action);
        }
    }
    $scope.changeGroupPermission = function(group){
        var data = {};
        data.id = group.id;
        data.on = group.on;
        data.actions = [];
        for(var a in group.actions){
            var act = group.actions[a];
            if(act.on != group.on){
                data.actions.push(act);
            }
        }
        if(data.actions.length==0) return;
        data.uid = $scope.form.user_id;
        AppRequest.Post('permission/change_group_action_map', $rootScope, data, function(res){
            if(res.success){
                var g = $scope.data[group.id];
                for(var a in g.actions){
                    act = g.actions[a];
                    act.on = group.on;
                }
            }else{
                $scope.msg = res.error.message;
            }
        });
    }
    $scope.showConfirmAddGroup = function(ev) {
        // Appending dialog to document.body to cover sidenav in docs app
        var confirm = $mdDialog.confirm()
              .title('Bạn có chắc chắn muốn thêm quyền từ nhóm không?')
              .textContent('Tất cả quyền từ nhóm sẽ được thêm cho User này.')
              .ariaLabel('Lucky day')
              .targetEvent(ev)
              .ok('Đồng ý')
              .cancel('Bỏ qua');
    
        $mdDialog.show(confirm).then(function() {
            add_group_action();
        }, function() {
            $scope.status = 'You decided to keep your debt.';
        });
    };
    $scope.showConfirmResetGroup = function(ev) {
        var confirm = $mdDialog.confirm()
              .title('Bạn có chắc chắn muốn thiết lập lại quyền nhóm không?')
              .textContent('Tất cả quyền của User sẽ bị xóa, sau đó thiết lập lại quyền theo nhóm cho User này.')
              .ariaLabel('Lucky day')
              .targetEvent(ev)
              .ok('Đồng ý')
              .cancel('Bỏ qua');
    
        $mdDialog.show(confirm).then(function() {
            reset_group_action();
        }, function() {
            $scope.status = 'You decided to keep your debt.';
        });
    };
    /* private functions */
    /**
     * init values for screen (form)
     */
    function init(t){
        var self = t;

        // autocomplete
        self.simulateQuery = false;
        self.isDisabled    = false;

        self.querySearch   = querySearch;
        $scope.autoComItems = []
        self.selectedItemChange = selectedItemChange;
        self.searchTextChange   = searchTextChange;
        // end autocomplete

        $scope.form = {};
        $scope.user = {};

        var params = $rootScope.params;
        if(params){
            if(params.user_id && params.username){
                load_permission_list(params.user_id);
                $scope.user.user_id = params.user_id;
                $scope.user.username = params.username;
                $scope.user.acl_group_id = params.acl_group_id;
                $scope.form.user_id = params.user_id;
                $scope.form.username = params.username;
                self.searchText = params.username;
            }
        }else{
            $rootScope.params = {}
        }
    }
    function load_permission_list(id='') {
        AppRequest.Get('permission/load_permission_list/' +id, $rootScope, function(res){
            if(res.success){
                $scope.data = res.data;
            }else{
                $scope.msg = res.error.message;
            }
        });
    }
    function load_user_group(uid){
        
    }
    function add_action(action) {
        var data = {
            user_id : $scope.form.user_id,
            acl_action_id: action.id
        }
        AppRequest.Post('permission/add_user_action_map', $rootScope, data, function(res){
            if(res.success){
                //$scope.data = res.data;
            }else{
                $scope.msg = res.error.message;
                action.on = false;
            }
        });
    }
    function add_group_action() {
        var data = {
            user_id : $scope.form.user_id,
            acl_group_id: $scope.form.acl_group_id
        }
        AppRequest.Post('permission/add_group_action_map', $rootScope, data, function(res){
            if(res.success){
                //$scope.data = res.data;
            }else{
                $scope.msg = res.error.message;
            }
        });
    }
    function del_action(action) {
        var data = {
            user_id : $scope.form.user_id,
            acl_action_id: action.id
        }
        AppRequest.Post('permission/del_user_action_map', $rootScope, data, function(res){
            if(res.success){
                //$scope.data = res.data;
            }else{
                $scope.msg = res.error.message;
                action.on = true;
            }
        });
    }
    function reset_group_action() {
        var data = {
            user_id : $scope.form.user_id,
            acl_group_id: $scope.form.acl_group_id
        }
        AppRequest.Post('permission/reset_group_action_map', $rootScope, data, function(res){
            if(res.success){
                //$scope.data = res.data;
            }else{
                $scope.msg = res.error.message;
            }
        });
    }
    function findUser(data = {}, page = 1) {
        data.page = page;
        data.enable = 1;
        return $http({
            method : "POST",
            url : Configs.apiEndPoint + 'user/find',
            data : data,
            headers : Configs.headerReq,
        }).then(function Success(res) {
            return res.data.data.data_list;
        });
    }

    // for autocomplete
    function searchTextChange(text) {
    }
    
    function selectedItemChange(item) {
        if(item){
            $scope.form.user_id = item.user_id;
            $scope.form.username = item.username;
            $scope.user.user_id = item.user_id;
            $scope.user.username = item.username;
            $scope.user.name = item.name;
            $scope.user.acl_group_id = item.acl_group_id;
            //$rootScope.params = $scope.user;
            $rootScope.params.user_id = item.user_id
            $rootScope.params.username = item.username
            $rootScope.params.name = item.name
            load_permission_list($scope.form.user_id);
        }
    } 
    
    function querySearch(text){
        if(!text || undefined==text) return [];
        var data = {username: text};
        return findUser(data, 1);
    }      
    // end autocomplete

});