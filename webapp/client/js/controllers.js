// navbarCnt, sidebarCnt, topnavCnt
angular.module('app')
.controller('navbarCnt', function navbarCnt($scope,$rootScope,AppRequest,$location) {
    init();
    $scope.logoutFn = function() {
        AppRequest.Post('user/logout', $rootScope, $scope.form,function(res){
            if(res.success){
                $rootScope.ACL = null;
                $rootScope.user = null;
                $location.path( "/login" );
            }else{
                $scope.msg = res.error.message;
            }
            
        });
    }
    /* private functions */
    /**
     * init values for screen (form)
     */
    function init(){
        $scope.msg = '';
        $scope.form = {};
        loadACL();
    }
    function loadACL(){
        AppRequest.Post('user/load_acl', $rootScope, $scope.form,function(res){
            if(res.success){
                $rootScope.ACL = res.data;
            }else{
                $scope.msg = res.error.message;
                $location.path( "/login" );
            }            
        });
    }
});
angular.module('app')
.controller('sidebarCnt', function sidebarCnt($scope,$rootScope,AppRequest,$location) {
    init();
    /* private functions */
    /**
     * init values for screen (form)
     */
    function init(){
        $scope.msg = '';
        $scope.form = {};
    }
});
angular.module('app')
.controller('topnavCnt', function topnavCnt($scope,$rootScope,AppRequest,$location) {
    init();
    /* private functions */
    /**
     * init values for screen (form)
     */
    function init(){
        $scope.msg = '';
        $scope.form = {};
    }
});