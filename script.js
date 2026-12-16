// Fetch Users Data using .then() and .catch()
// API Endpoint:

const Url = "https://jsonplaceholder.typicode.com/users"

// Make HTTP request:

fetch(Url)

// Convert response into JSON:

.then((response) => {
    return response.json();
})

// Get and display users data:

.then((data) => {
    console.log("Users Data using .then() and .catch():");
    console.log(data);
})

// Handle Errors:

.catch((error) => {
    console.log("Error fetching users:" , error);
});


// Fetch Users Data using Async/Await
// Create the async function:

async function fetchUsers() {

    try {
        // Make HTTP request:
        const response = await fetch(Url);

        // Convert response into JSON:
        const data = await response.json();

        // Display users data:
        console.log("Users Data using Async/Await:");
        console.log(data);
    }
    
    // Handle Errors:

    catch(error) {
        console.log("Error fetching users:" , error);
    }
}
 
// Call the async Function:

fetchUsers();

