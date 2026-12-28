// api end point url
const Url='https://jsonplaceholder.typicode.com/users'   

// fetch url

const data=fetch(Url);

// access the promise status using .then and catch method
data
    .then(res => res.json())
    .then(result=>console.log(result))
    .catch(err=>console.log(err))



// define async function
async function fetchUser() {

    // try block for fetch api endpoint
    try{
        const res=await fetch(Url);
          const data = await res.json();
          console.log(data)
    }

    // catch the error
    catch(err){
        console.log(err)
    }
    
}


// function call
fetchUser()