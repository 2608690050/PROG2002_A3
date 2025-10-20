// Admin API Service for Charity Events
angular.module('adminApp')
  .service('AdminApiService', ['$http', 'API_BASE', function($http, API_BASE) {
    
    // Helper function to format money
    this.formatMoney = function(amount) {
      return new Intl.NumberFormat('en-AU', {
        style: 'currency',
        currency: 'AUD'
      }).format(amount || 0);
    };

    // Helper function to check if date is past
    this.isPast = function(dateStr) {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const eventDate = new Date(dateStr);
      return eventDate < today;
    };

    // Helper function to format date and time
    this.formatDateTime = function(dateStr, timeStr) {
      const dateOnly = dateStr.split('T')[0];
      const [year, month, day] = dateOnly.split('-').map(Number);
      const [hour, minute, second] = (timeStr || "00:00:00").split(":").map(Number);
      const date = new Date(year, month - 1, day, hour, minute, second);
      return date.toLocaleString();
    };

    // Get all events (for admin dashboard)
    this.getAllEvents = function() {
      return $http.get(API_BASE + '/events', { params: { status: '' } })
        .then(function(response) {
          return response.data.data;
        });
    };

    // Get single event with registrations
    this.getEvent = function(id) {
      return $http.get(API_BASE + '/events/' + id)
        .then(function(response) {
          return response.data.data;
        });
    };

    // Get categories
    this.getCategories = function() {
      return $http.get(API_BASE + '/categories')
        .then(function(response) {
          return response.data.data;
        });
    };

    // Create new event
    this.createEvent = function(eventData) {
      return $http.post(API_BASE + '/events', eventData)
        .then(function(response) {
          return response.data;
        });
    };

    // Update event
    this.updateEvent = function(id, eventData) {
      return $http.put(API_BASE + '/events/' + id, eventData)
        .then(function(response) {
          return response.data;
        });
    };

    // Delete event
    this.deleteEvent = function(id) {
      return $http.delete(API_BASE + '/events/' + id)
        .then(function(response) {
          return response.data;
        });
    };

    // Get event registrations
    this.getEventRegistrations = function(eventId) {
      return $http.get(API_BASE + '/register/event/' + eventId)
        .then(function(response) {
          return response.data.data;
        });
    };

    // Category Management APIs
    // Get all categories
    this.getAllCategories = function() {
      return $http.get(API_BASE + '/categories')
        .then(function(response) {
          return response.data.data;
        });
    };

    // Get single category
    this.getCategory = function(id) {
      return $http.get(API_BASE + '/categories/' + id)
        .then(function(response) {
          return response.data.data;
        });
    };

    // Create new category
    this.createCategory = function(categoryData) {
      return $http.post(API_BASE + '/categories', categoryData)
        .then(function(response) {
          return response.data;
        });
    };

    // Update category
    this.updateCategory = function(id, categoryData) {
      return $http.put(API_BASE + '/categories/' + id, categoryData)
        .then(function(response) {
          return response.data;
        });
    };

    // Delete category
    this.deleteCategory = function(id) {
      return $http.delete(API_BASE + '/categories/' + id)
        .then(function(response) {
          return response.data;
        });
    };
  }]);


