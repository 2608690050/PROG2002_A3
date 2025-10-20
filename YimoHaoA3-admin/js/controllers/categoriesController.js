// Categories Management Controller
angular.module('adminApp')
  .controller('CategoriesController', ['$scope', 'AdminApiService', function($scope, AdminApiService) {
    $scope.categories = [];
    $scope.loading = true;
    $scope.error = null;

    // Load all categories
    $scope.loadCategories = function() {
      $scope.loading = true;
      $scope.error = null;
      
      AdminApiService.getAllCategories()
        .then(function(categories) {
          $scope.categories = categories;
          $scope.loading = false;
        })
        .catch(function(error) {
          $scope.error = 'Failed to load categories: ' + (error.data ? error.data.message : error.message);
          $scope.loading = false;
        });
    };

    // Delete category
    $scope.deleteCategory = function(category) {
      if (!confirm('Are you sure you want to delete "' + category.name + '"? This action cannot be undone.')) {
        return;
      }

      AdminApiService.deleteCategory(category.id)
        .then(function(response) {
          alert('Category deleted successfully');
          $scope.loadCategories(); // Reload the list
        })
        .catch(function(error) {
          alert('Failed to delete category: ' + (error.data ? error.data.message : error.message));
        });
    };

    // Initialize
    $scope.loadCategories();
  }]);
