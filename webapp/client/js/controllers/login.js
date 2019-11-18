angular.module('app')
.controller('loginCnt', function loginCnt($scope,$rootScope,AppRequest,$location,$cookies) {
    init();
    $scope.loginFn = function() {
        AppRequest.Post('user/login', $rootScope, $scope.form,function(res){
            if(res.success){
                // $rootScope.user = res.data;
                // $rootScope.$userkey = res.data.security.secret;
                // $cookies.put('userkey', res.data.security.secret);
                // $location.path( "/dashboard" );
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
    }
});