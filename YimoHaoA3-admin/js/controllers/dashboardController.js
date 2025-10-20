// Dashboard Controller
angular.module('adminApp')
  .controller('DashboardController', ['$scope', 'AdminApiService', function($scope, AdminApiService) {
    $scope.events = [];
    $scope.loading = true;
    $scope.error = null;

    // Load all events
    $scope.loadEvents = function() {
      $scope.loading = true;
      $scope.error = null;
      
      AdminApiService.getAllEvents()
        .then(function(events) {
          $scope.events = events;
          $scope.loading = false;
        })
        .catch(function(error) {
          $scope.error = 'Failed to load events: ' + error.data.message;
          $scope.loading = false;
        });
    };

    // Delete event
    $scope.deleteEvent = function(event) {
      if (!confirm('Are you sure you want to delete "' + event.name + '"? This action cannot be undone.')) {
        return;
      }

      AdminApiService.deleteEvent(event.id)
        .then(function(response) {
          alert('Event deleted successfully');
          $scope.loadEvents(); // Reload the list
        })
        .catch(function(error) {
          alert('Failed to delete event: ' + (error.data.message || error.message));
        });
    };

    // Get status badge class
    $scope.getStatusBadgeClass = function(event) {
      if (AdminApiService.isPast(event.event_date)) {
        return 'badge-past';
      } else if (event.status === 'suspended') {
        return 'badge-suspended';
      } else {
        return 'badge-active';
      }
    };

    // Get status text
    $scope.getStatusText = function(event) {
      if (AdminApiService.isPast(event.event_date)) {
        return 'Past';
      } else if (event.status === 'suspended') {
        return 'Suspended';
      } else {
        return 'Active';
      }
    };

    // Helper functions for template
    $scope.formatMoney = AdminApiService.formatMoney;
    $scope.isPast = AdminApiService.isPast;
    $scope.formatDateTime = AdminApiService.formatDateTime;

    // Initialize
    $scope.loadEvents();
  }]);


