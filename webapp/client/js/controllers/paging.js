
angular.module('app')
.controller('pagingCnt', function pagingCnt($scope,$rootScope,AppRequest,$location) {
    init();
    
    
    /* private functions */
    /**
     * init values for screen (form)
     */
    function init(){
        $scope.paging = {};
        $scope.paging.current_page = 5;
        $scope.paging.total_page = 20;
        $scope.paging.total_record = 100;
        $scope.paging.pages = [1,2,3,4,5,6,7,8,9,10,11,12,13,14,16,17,18,19,20];
    }
    $scope.SetPage = function(page){        
        $scope.paging.current_page = page;
        // TODO: reload data
    }
    $scope.FirstPage = function(page){        
        $scope.paging.current_page = 1;
        // TODO: reload data
    }
    $scope.EndPage = function(page){        
        $scope.paging.current_page = $scope.paging.total_page;
        // TODO: reload data
    }
});