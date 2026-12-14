// Fetch Users Data using .then() and .catch()

// Make HTTP request:

// fetch("https://jsonplaceholder.typicode.com/users")


// Convert response to JSON:

// .then((response) => {
//     return response.json();
// })

// Get and display users data:

// .then((data) => {
//     console.log(data);
// })

// Handle Errors:

// .catch((error) => {
//     console.log(error);
// });


// Fetch Users Data using Async/Await

// Create the async function:

// async function fetchUsers() {

//     try {

//         Make HTTP request:
//         const response = await fetch("https://jsonplaceholder.typicode.com/users");

//         Convert response into JSON:
//         const data = await response.json();

//         Display users data:
//         console.log(data);
//     }
    
//     Handle Errors:

//     catch(error) {
//         console.log(error);
//     }
// }

// fetchUsers();