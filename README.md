This repository contains a RESTful backend service for managing student course and grade data, built using Node.js and Express. 
The API exposes structured endpoints for creating, retrieving, and updating course-related records. 

The service uses a relational SQL database to store and organize data and is designed as a self-contained backend application that serves as a focused implementation of a REST API.

What this project demonstrates:
- Implementation of a RESTful API using Node.js and Express
- Adherence to a CRUD-oriented API design model
- Integration of a relational SQL database with a RESTful API
- Use of structured routing and standard HTTP methods in a backend service

This project was developed in an academic setting as part of an enterprise web development course. 
While it follows a three-tiered architecture, the project was developed primarily as a backend exercise focused on designing and implementing RESTful APIs.

Below are some notes on the folder structure and instructions for running the project locally:
- client: Includes all frontend functionality like html pages and frontend js
- rest_api: Includes all backend functionality for the rest api such as routes, controllers, models, as well as db.js and server.js
- sql: Includes the database schema as well as population scripts for students and courses for convenience
- db.js is where a local database connection can be configured 
- npm install can be used to install the dependencies
- server.js can be run to host a local server 
