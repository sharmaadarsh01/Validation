
// babu ye user name ka hai thik hai
var f = document.querySelector("form");
f.addEventListener("submit", (event) => {
    event.preventDefault(); //data ko reset ke liye ye kiya gaya hai
    let un = document.getElementById("usr").value.trim();
    let unrex = /^[A-Za-z]*$/
    if(un===""){
        alert("Username khali nhi rahana chehiye");

        // document.getElementById("error").innerText="Khali mat rakho bhai";

    } else if (un.length <2) {
        alert("Name 2 se chota nhi hona chehiye");
    } else if (un.length > 30){
     alert("name 30 se bara nhi hona chehiye");
    } else if (!unrex.test(un)) {
        alert("Sirf letter dalo")
    }
     else {
        alert("Valid name hai");
    }
})

// for password

let password = document.getElementById("pwd").value.trim();
let pwdreg = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!#%*?&])[A-Za-z\d@$!#%*?&]{8,}$/
if(!pwdreg.test(password)) {
    alert("Invalid hai")
} else {
    alert("valid hai")
}

// for email
let email = document.getElementById("email").value.trim();
let emareg = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
if(!emareg.test(email)){
    alert("invalid email hai thik se dalo")
} else{
    alert("valid email hai chap ke dalo")
}

























































// //Email validation
    //     let email = document.getElementById("email").value.trim();
    //    let emaiRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    //    if(!emaiRegex.test(email)){
    //         alert(" Invalid email");
    //    }else {
    //     alert("Valid Email");
    //    }

    //     //Password validation
    //    const password = document.getElementById("password").value; 

    //     // At least one letter/At least one digit At least one special character from @$!%*?&/Minimum length 8

    //     const passwordPattern = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/; 
    //     if (!passwordPattern.test(password)) { 
    //         alert("Password must be at least 8 characters long and include at least one letter and one number."); 
    //     } 
    //     alert("Password is valid!"); 
        
    //     alert("Form Submitted");