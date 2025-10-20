// Category Edit Controller
angular.module('adminApp')
  .controller('CategoryEditController', ['$scope', '$routeParams', '$location', 'AdminApiService', function($scope, $routeParams, $location, AdminApiService) {
    $scope.category = null;
    $scope.loading = true;
    $scope.submitting = false;
    $scope.error = null;
    $scope.success = false;

    // Load category data
    $scope.loadCategory = function() {
      $scope.loading = true;
      $scope.error = null;
      
      AdminApiService.getCategory($routeParams.id)
        .then(function(category) {
          $scope.category = category;
          $scope.loading = false;
        })
        .catch(function(error) {
          $scope.error = 'Failed to load category: ' + (error.data ? error.data.message : error.message);
          $scope.loading = false;
        });
    };

    // Submit updated category
    $scope.submitCategory = function() {
      if (!$scope.category.name) {
        $scope.error = 'Category name is required';
        return;
      }

      $scope.submitting = true;
      $scope.error = null;

      AdminApiService.updateCategory($routeParams.id, $scope.category)
        .then(function(response) {
          $scope.success = true;
          $scope.submitting = false;
          // Redirect to categories list after 2 seconds
          setTimeout(function() {
            $location.path('/categories');
          }, 2000);
        })
        .catch(function(error) {
          $scope.error = 'Failed to update category: ' + (error.data ? error.data.message : error.message);
          $scope.submitting = false;
        });
    };

    // Initialize
    $scope.loadCategory();
  }]);
