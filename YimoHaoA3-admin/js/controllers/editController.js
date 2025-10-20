// Edit Controller
angular.module('adminApp')
  .controller('EditController', ['$scope', '$routeParams', '$location', 'AdminApiService', function($scope, $routeParams, $location, AdminApiService) {
    $scope.categories = [];
    $scope.event = null;
    $scope.registrations = [];
    $scope.loading = true;
    $scope.submitting = false;
    $scope.error = null;
    $scope.success = false;

    // Load event and categories
    $scope.loadData = function() {
      $scope.loading = true;
      $scope.error = null;
      
      // Load categories and event data in parallel
      Promise.all([
        AdminApiService.getCategories(),
        AdminApiService.getEvent($routeParams.id),
        AdminApiService.getEventRegistrations($routeParams.id)
      ])
      .then(function(results) {
        $scope.categories = results[0];
        $scope.event = results[1];
        $scope.registrations = results[2];
        $scope.loading = false;
      })
      .catch(function(error) {
        $scope.error = 'Failed to load data: ' + error.data.message;
        $scope.loading = false;
      });
    };

    // Submit updated event
    $scope.submitEvent = function() {
      if (!$scope.editForm.$valid) {
        $scope.error = 'Please fill in all required fields correctly.';
        return;
      }

      $scope.submitting = true;
      $scope.error = null;

      AdminApiService.updateEvent($routeParams.id, $scope.event)
        .then(function(response) {
          $scope.success = true;
          $scope.submitting = false;
          // Redirect to dashboard after 2 seconds
          setTimeout(function() {
            $location.path('/');
          }, 2000);
        })
        .catch(function(error) {
          $scope.error = 'Failed to update event: ' + (error.data.message || error.message);
          $scope.submitting = false;
        });
    };

    // Helper functions for template
    $scope.formatMoney = AdminApiService.formatMoney;
    $scope.formatDateTime = AdminApiService.formatDateTime;

    // Initialize
    $scope.loadData();
  }]);


