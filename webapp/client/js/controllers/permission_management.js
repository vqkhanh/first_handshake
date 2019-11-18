
angular.module('app')
.controller('permissionManagementCnt', function permissionCnt($scope,$rootScope,AppRequest,$location, $mdDialog) {
    init(this);

    $scope.showGroupFn = function(group){
        group.hide = !group.hide;
    }
    $scope.showAllFn = function(){
        $scope.hide = !$scope.hide;
        for(var g in $scope.data){
            var group = $scope.data[g];
            group.hide = $scope.hide;
        }
    }
    $scope.showEditGroupFn = function(group){
        delete group.msg;
        group.isEdit=!group.isEdit;
    }
    $scope.delGroupFn = function(group, ev){
        delete group.msg;
        if(group.actions.length>0){
            group.msg = 'Không thể xóa group tồn tại action';
        }else{
            // Appending dialog to document.body to cover sidenav in docs app
            var confirm = $mdDialog.confirm()
                .title('Bạn có chắc chắn xóa nhóm quyền này?')
                .textContent('Hãy xác nhận kỹ trước khi xóa.')
                .ariaLabel('Lucky day')
                .targetEvent(ev)
                .ok(' Đồng ý ')
                .cancel(' Bỏ qua ');

            $mdDialog.show(confirm).then(function() {
                var data = {
                    id: group.id,
                    name: group.name
                }
                AppRequest.Post('permission/delete_group', $rootScope, data,function(res){
                    if(res.success){
                        var index = $scope.data.indexOf(group);
                        $scope.data.splice(index, 1);
                    }else{
                        group.msg = res.error.message;
                    }
                });
            }, function() {
                $scope.status = 'You decided to keep your debt.';
            });
        }
    }
    $scope.showAddGroupFn = function(){
        var new_group = {
            name: ''
        }
        $scope.new_group = new_group;
    }
    $scope.delNewGroupFn = function(){
        delete $scope.new_group;
    }
    $scope.addNewGroupFn = function(new_group){
        var data = {
            id: new_group.id,
            name: new_group.name
        }
        AppRequest.Post('permission/add_group', $rootScope, data,function(res){
            if(res.success){
                $scope.data.unshift(new_group);
                delete $scope.new_group;
            }else{
                new_group.msg = res.error.message;
            }
        });
    }

    // actions 
    $scope.showEditActionFn = function(action){
        action.isEdit=!action.isEdit;
    }
    $scope.showAddActionFn = function(group){
        group.isAddAction=!group.isAddAction;
    }
    $scope.delActionFn = function(group, action, ev){
        // Appending dialog to document.body to cover sidenav in docs app
        var confirm = $mdDialog.confirm()
        .title('Bạn có chắc chắn xóa quyền này?')
        .textContent('Hãy xác nhận kỹ. Nếu xóa quyền này thì [Người dùng] không thể truy cập action tương ứng')
        .ariaLabel('Lucky day')
        .targetEvent(ev)
        .ok(' Đồng ý ')
        .cancel(' Bỏ qua ');

        $mdDialog.show(confirm).then(function() {
            var data = {
                id: action.id,
                url: action.url,
                name: action.name
            }
            AppRequest.Post('permission/delete_action', $rootScope, data,function(res){
                if(res.success){
                    var index = group.actions.indexOf(action);
                    group.actions.splice(index, 1);
                }else{
                    action.msg = res.error.message;
                }
            });
        }, function() {
            $scope.status = 'You decided to keep your debt.';
        });
    }
    $scope.updateActionFn = function(action){
        if(!action.name || !action.url){
            action.msg = 'Tên quyền hoặc action không được trống';
        }else{
            var data = {
                id: action.id,
                url: action.url,
                name: action.name,
                _order: action._order
            }
            AppRequest.Post('permission/update_action', $rootScope, data,function(res){
                if(res.success){
                    action.isEdit = false;
                }else{
                    action.msg = res.error.message;
                }
            });
        }
    }
    $scope.addActionFn = function(group, new_action){
        if(!new_action.name || !new_action.url){
            new_action.msg = 'Tên quyền hoặc action không được trống';
        }else{
            var data = {
                url: new_action.url,
                name: new_action.name,
                _order: new_action._order,
                acl_group_action_id: group.id,
                _type: new_action._type,
                acl_type_action_id: new_action.acl_type_action_id
            }
            AppRequest.Post('permission/add_action', $rootScope, data,function(res){
                if(res.success){
                    group.isAddAction = false;
                    group.actions.push(new_action);
                }else{
                    new_action.msg = res.error.message;
                }
            });
        }
    }
    
    /* private functions */
    /**
     * init values for screen (form)
     */
    function init(t){
        var self = t;

        $scope.data = {};
        $scope.user = {};
        load_all_permission();
    }
    function load_all_permission() {
        AppRequest.Get('permission/load_all_permission/', $rootScope, function(res){
            if(res.success){
                $scope.data = res.data;
            }else{
                $scope.msg = res.error.message;
            }
        });
    }

});