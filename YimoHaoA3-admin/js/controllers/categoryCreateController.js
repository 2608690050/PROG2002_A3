// Category Create Controller
angular.module('adminApp')
  .controller('CategoryCreateController', ['$scope', '$location', 'AdminApiService', function($scope, $location, AdminApiService) {
    $scope.category = {
      name: '',
      description: ''
    };
    $scope.submitting = false;
    $scope.error = null;
    $scope.success = false;

    // Submit new category
    $scope.submitCategory = function() {
      if (!$scope.category.name) {
        $scope.error = 'Category name is required';
        return;
      }

      $scope.submitting = true;
      $scope.error = null;

      AdminApiService.createCategory($scope.category)
        .then(function(response) {
          $scope.success = true;
          $scope.submitting = false;
          // Redirect to categories list after 2 seconds
          setTimeout(function() {
            $location.path('/categories');
          }, 2000);
        })
        .catch(function(error) {
          $scope.error = 'Failed to create category: ' + (error.data ? error.data.message : error.message);
          $scope.submitting = false;
        });
    };
  }]);
