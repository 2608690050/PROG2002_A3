// Create Controller
angular.module('adminApp')
  .controller('CreateController', ['$scope', '$location', 'AdminApiService', function($scope, $location, AdminApiService) {
    $scope.categories = [];
    $scope.event = {
      name: '',
      short_description: '',
      full_description: '',
      event_date: '',
      event_time: '',
      location: '',
      address: '',
      city: '',
      state: '',
      postcode: '',
      category_id: '',
      organisation_id: 1, // Default to first organisation
      ticket_price: 0,
      goal_amount: 0,
      raised_amount: 0,
      image_url: '',
      status: 'active'
    };
    $scope.loading = false;
    $scope.submitting = false;
    $scope.error = null;
    $scope.success = false;

    // Load categories
    $scope.loadCategories = function() {
      $scope.loading = true;
      
      AdminApiService.getCategories()
        .then(function(categories) {
          $scope.categories = categories;
          $scope.loading = false;
        })
        .catch(function(error) {
          $scope.error = 'Failed to load categories: ' + error.data.message;
          $scope.loading = false;
        });
    };

    // Submit new event
    $scope.submitEvent = function() {
      if (!$scope.createForm.$valid) {
        $scope.error = 'Please fill in all required fields correctly.';
        return;
      }

      $scope.submitting = true;
      $scope.error = null;

      AdminApiService.createEvent($scope.event)
        .then(function(response) {
          $scope.success = true;
          $scope.submitting = false;
          // Redirect to dashboard after 2 seconds
          setTimeout(function() {
            $location.path('/');
          }, 2000);
        })
        .catch(function(error) {
          $scope.error = 'Failed to create event: ' + (error.data.message || error.message);
          $scope.submitting = false;
        });
    };

    // Initialize
    $scope.loadCategories();
  }]);


