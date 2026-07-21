

# Todo App Frontend

A responsive Todo application frontend built with **React**. It provides an intuitive interface for managing tasks and communicates with the backend through REST APIs.

## Features

- Create new tasks
- View all tasks
- Delete tasks
- Responsive design
- Bootstrap-based UI

##  Tech Stack

- React
- CREATE-REACT-APP
- JavaScript
- Bootstrap 5
- Fetch API


## Install dependencies:

npm install

## Start the development server:

npm start


## The application will be available at:

http://localhost:3000

##  Backend Integration

This project communicates with the backend using the **Fetch API**.

During development, API requests are routed through the proxy configured in `package.json`.

## json proxy
"proxy": "http://localhost:8129"

This allows API calls like:

## API calls
fetch("/api/todos")

