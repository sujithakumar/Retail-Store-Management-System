**# Retail Store Management System**
  A modern, enterprise-style Retail Store Management application built using Angular 22, NgRx, RxJS, TypeScript and Tailwind CSS. 
  This project demonstrates scalable frontend architecture, centralized state management, reusable components, advanced routing, API integration and reactive programming concepts used in real-world enterprise applications.

**# Project Overview**
The Retail Store Management System helps store administrators manage products, inventory, orders, customers and suppliers through a centralized dashboard.
The application provides complete CRUD operations, advanced search, filtering, sorting, pagination and inventory monitoring.

**# Technology Stack**
	Technology	      Purpose
	Angular 22    	  Frontend framework
	TypeScript	      Application development
	NgRx Store    	  Centralized state management
	NgRx Effects	    Asynchronous API operations
	RxJS	            Reactive programming
	Tailwind CSS  	  Responsive UI styling
	JSON Server	      Mock REST API
	Reactive Forms	  Form handling and validation
	Angular Router	  Navigation and lazy loading
	Git & GitHub	    Version control

	**# Key Features**
	**1. Dashboard**
		• Total products, orders and customers.
		• Revenue summary.
		• Low-stock alerts.
		• Recent orders.
		• Sales overview.
**	2. Product Management**
		• Create, read, update and delete products.
		• Search products by name and SKU.
		• Filter by category, brand and stock status.
		• Sort by product name, price and stock.
		• Pagination.
		• Product details view.
		• Low-stock identification.
**	3. Inventory Management**
		• Monitor available stock.
		• Update stock quantities.
		• Identify low-stock products.
		• Track inventory status.
	**4. Order Management**
		• View and manage customer orders.
		• Search and filter orders.
		• Update order status.
		• Track payment status.
		• View order details.
**	5. Customer Management**
		• Customer CRUD operations.
		• Search and filter customers.
		• View customer information.
		• Track customer order history.
**	6. Supplier Management**
		• Manage supplier information.
		• Associate suppliers with products.
		• View supplier details.

**# Angular Architecture**
The application follows a feature-based architecture for better maintainability, scalability and separation of concerns.
Core: Authentication, guards, interceptors and resolvers.
Shared: Reusable components, pipes and directives.
Features: Independent business modules.
Store: Feature-level NgRx state management.
Services: REST API communication.
Models: TypeScript interfaces and data structures.

	**State Management – NgRx**
	NgRx is used to manage shared application state, particularly for Products and Orders.
	The application follows the unidirectional data flow:
	Component → Action → Effect → Service → API → Success/Failure Action → Reducer → Selector → Component
	**Key concepts:**
		• Actions
		• Reducers
		• Effects
		• Selectors
		• Immutable state updates
		• Loading and error states
		• Derived state
	⚡ **RxJS Concepts**
	Practical implementation of commonly used RxJS operators:
		• switchMap
		• mergeMap
		• concatMap
		• exhaustMap
		• debounceTime
		• distinctUntilChanged
		• combineLatest
		• forkJoin
		• catchError
		• tap
		• map
		• finalize
		• takeUntilDestroyed
		• shareReplay
	🛡️ Routing & HTTP
	**Angular Routing**
		• Standalone routing.
		• Lazy-loaded feature routes.
		• Functional route guards.
		• Functional resolvers.
		• Route parameters.
		• Query parameters.
		• Role-based access control.
		• Wildcard routes.
**	HTTP Interceptors**
		• Authentication token handling.
		• Centralized error handling.
		• Global loading indicators.
	


