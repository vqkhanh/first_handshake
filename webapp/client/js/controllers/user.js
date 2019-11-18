
angular.module('app')
.controller('userCnt', function userCnt($scope,$rootScope,AppRequest,$location, $mdDialog, $timeout, Excel) {
    var self = this;
    init();
    
    $scope.findFn = function(){
        $scope.paging.page = 1;
        find(1);
    }
    $scope.showUserFormFn = function(ev, user){
        $mdDialog.show({
            locals: {user:user, groups: $scope.groups},
            controller: DialogController,
            templateUrl: 'views/elements/user_form.html',
            parent: angular.element(document.body),
            targetEvent: ev,
            clickOutsideToClose:false,
            fullscreen: true // Only for -xs, -sm breakpoints.
        })
        .then(function(answer) {
            if(!answer.isEdit){
                // add user
                $scope.data_list.unshift(answer);
            }else{
                // update group id
                user.acl_group_id = user.group.id;
            }
        }, function() {
            $scope.status = 'You cancelled the dialog.';
        });
    }
    $scope.goPermissionFn = function(user){
        //$rootScope.params = {
            $rootScope.params.user_id = user.user_id
            $rootScope.params.username = user.username
            $rootScope.params.acl_group_id = user.acl_group_id
        //}
        $location.path( "/user/permission" );
    }
    $scope.exportToExcel=function(tableId){ // ex: '#my-table'
        var exportHref=Excel.tableToExcel(tableId,'WireWorkbenchDataExport');
        $timeout(function(){location.href=exportHref;},100); // trigger download
    }
    /* private functions */
    /**
     * init values for screen (form)
     */
    function init(){
        // autocomplete
        self.repos         = loadAllDepart();
        self.querySearch   = querySearch;
        self.selectedItemChange = selectedItemChange;
        self.searchTextChange   = searchTextChange;
        // end autocomplete

        $scope.form = {};
        $scope.form.group = {id:''};
        var params = $rootScope.params;
        if(params){
            if(params.group_id){
                $scope.form.group = {
                    id:params.group_id,
                    name:params.group_name
                };
            }
            if(params.enable){
                $scope.form.enable = params.enable
            }
            if(params.username){
                $scope.form.username = params.username
            }
        }else{
            $rootScope.params = {}
        }
        //$scope.form.enable = 1;
        $scope.paging = {};
        $scope.paging.current_page = 1;
        $scope.paging.total_page = 1;
        $scope.paging.total_record = 1;
        $scope.paging.pages = [];
        find();
        departments();
        groups();
    }
    function find(page = 1) {
        data = $scope.form;
        data.acl_group_id = data.group.id;
        data.page = page;
        AppRequest.Post('user/find', $rootScope, data,function(res){
            if(res.success){
                $scope.data_list = res.data.data_list;
                var paging = res.data.paging;
                paging.total_page = parseInt((paging.total_record-1)/paging.row_per_page) + 1;
                paging.pages = [];
                for(i=1; i<=paging.total_page; i++){
                    paging.pages.push(i);
                }
                $scope.paging = paging;
                $scope.start_record = paging.row_per_page*(paging.current_page-1)+1;
                //$rootScope.params = {
                    if(data.acl_group_id) $rootScope.params.group_id = data.acl_group_id
                    $rootScope.params.enable = data.enable
                    $rootScope.params.username = data.username
                //};
            }else{
                $scope.msg = res.error.message;
            }
        });
    }
    function departments() {
        data = {};
        AppRequest.Post('department/find', $rootScope, data,function(res){
            if(res.success){
                $scope.departments = res.data;
            }else{
                $scope.msg = res.error.message;
                $scope.departments = [];
            }
        });
    }
    function groups() {
        data = {};
        AppRequest.Post('user_group/find', $rootScope, data,function(res){
            if(res.success){
                $scope.groups = res.data;
                $scope.groups.unshift({id:'', name:'--Chọn nhóm--'})
            }else{
                $scope.msg = res.error.message;
            }
        });
    }

    $scope.SetPage = function(page){        
        $scope.paging.current_page = page;
        find(page);
    }
    $scope.FirstPage = function(){        
        $scope.paging.current_page = 1;
        find(1);
    }
    $scope.EndPage = function(){        
        $scope.paging.current_page = $scope.paging.total_page;
        find($scope.paging.current_page);
    }

    // for autocomplete
    function querySearch (query) {
        var results = query ? self.repos.filter( createFilterFor(query) ) : self.repos
        return results;
    }

    function searchTextChange(text) {
    }

    function selectedItemChange(item) {
        if(item && item.department_id){
            $scope.form.department_id = item.department_id;
        }
    }

    /**
     * Build `components` list of key/value pairs
     */
    function loadAllDepart() {
        if(!$scope.departments){
            $timeout(loadAllDepart, 1000);
            return;
        }
        var repos = $scope.departments;
        self.repos = repos.map( function (repo) {
            repo.value = repo.vi_name.toLowerCase();
            return repo;
        });
        return self.repos;
    }

    /**
     * Create filter function for a query string
     */
    function createFilterFor(query) {
        var lowercaseQuery = angular.lowercase(query);

        return function filterFn(item) {
            return (item.value.indexOf(lowercaseQuery) === 0);
        };
    }
  // end autocomplete

    function DialogController($scope, $mdDialog, user, groups) {
        user.on = (user.enable==1);
        user.isEdit = (true && user && user.user_id);
        user.group = {
            id: user.acl_group_id
        }
        $scope.user = user;
        $scope.groups = groups;
        
        $scope.hideFn = function() {
            $mdDialog.hide();
        };
    
        $scope.cancelFn = function() {
            $mdDialog.cancel();
        };
        $scope.saveFn = function() {
            $scope.user.enable = ($scope.user.on)? 1: 0;
            var data = {
                user_id: $scope.user.user_id,
                username: $scope.user.username,
                password: $scope.user.password,
                enable: $scope.user.enable,
                room_id: $scope.user.room_id,
                acl_group_id: $scope.user.group.id
            }
            var answer = $scope.user;
            AppRequest.Post('user/save', $rootScope, data,function(res){
                if(res.success){
                    $mdDialog.hide(answer);
                }else{
                    $scope.msg = res.error.message;
                }
            });
        };
    }
});