# Fetch Users Data from API using JavaScript

## Project Overview

This project demonstrates how to fetch user data from an external REST API using JavaScript's Fetch API.

The same API request is implemented using two different approaches:

1. Promise chaining with `.then()` and `.catch()`.
2. Async/Await with `try...catch`.

The API returns an array of user objects, which is displayed in the browser console.

## API Endpoint

[JSONPlaceholder Users API](https://jsonplaceholder.typicode.com/users)

## Technologies Used

- HTML
- JavaScript
- Fetch API
- Promises
- Async/Await
- JSON

## Implementation

### 1. Using .then() and .catch()

- Make an HTTP request using `fetch()`.
- Convert the response into JSON using `response.json()`.
- Display the user data in the console.
- Handle errors using `.catch()`.

### 2. Using Async/Await

- Create an asynchronous function using `async`.
- Fetch API data using `await`.
- Convert the response into JSON.
- Display the user data in the console.
- Handle errors using `try...catch`.

## Features

- Fetch data from an external REST API.
- Handle asynchronous JavaScript operations.
- Convert API responses into JSON.
- Implement two different Promise-handling approaches.
- Handle errors during API requests.

## How to Run

1. Clone this repository:

   ```bash
   git clone https://github.com/sanjay7708/fetch-api-async-await.git
   ```

2. Open the project folder.
3. Open `index.html` in your browser.
4. Open Developer Tools using `F12`.
5. Navigate to the Console tab to view the fetched user data.

## Learning Outcomes

- Understanding the JavaScript Fetch API.
- Working with Promises.
- Understanding `.then()` and `.catch()`.
- Learning Async/Await.
- Handling errors using try...catch.
- Working with JSON responses from REST APIs.

## Author

Sanjay M

**Learning and practicing JavaScript asynchronous programming and API integration.**