// Admin AngularJS App Configuration
angular.module('adminApp', ['ngRoute'])
  .config(['$routeProvider', function($routeProvider) {
    $routeProvider
      .when('/', {
        templateUrl: 'views/dashboard.html',
        controller: 'DashboardController'
      })
      .when('/create', {
        templateUrl: 'views/create.html',
        controller: 'CreateController'
      })
      .when('/edit/:id', {
        templateUrl: 'views/edit.html',
        controller: 'EditController'
      })
      .when('/categories', {
        templateUrl: 'views/categories.html',
        controller: 'CategoriesController'
      })
      .when('/categories/create', {
        templateUrl: 'views/category-create.html',
        controller: 'CategoryCreateController'
      })
      .when('/categories/edit/:id', {
        templateUrl: 'views/category-edit.html',
        controller: 'CategoryEditController'
      })
      .otherwise({
        redirectTo: '/'
      });
  }])
  .constant('API_BASE', 'http://localhost:3000/api');


