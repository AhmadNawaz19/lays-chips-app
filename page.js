let icon = document.querySelector("#icon");
let currentBox = 1;

icon.addEventListener("click", () => {
  // Hide the current box
  document.querySelector(`.box${currentBox}`).style.display = "none";
  
  // Increment the counter
  currentBox++;
  
  // If the counter exceeds the number of boxes, reset it
  if (currentBox > 5) {
    currentBox = 1;
  }
  
  // Show the next box
  document.querySelector(`.box${currentBox}`).style.display = "block";
});

// here we torget the login form. his display none. but here we change display to block.
let form = document.querySelector(".form");
let login = document.querySelector(".Login");
n = 0;
login.addEventListener("click",()=>{ // click to the login in navbar.
  if( n == 0){
    n = 1;
    form.style.display = "block"; // login form will displayed on page.
    AccountForm.style.display = "none"; // Accountform  hide. if he unhide.
    signup.style.display = "none"; // and the signup form be hide. if he is unhide
  }else{
    n = 0;
    form.style.display = "none"; // and then when we again click on login so the login form will going hide here.
  }
})

let Account = document.querySelector(".Account"); // here we torget Account in navbar.
let AccountForm = document.querySelector(".AccountForm"); // and here we torget the Account Menu.
Account.addEventListener("click",()=>{ // click on Account in navbar.
  if(n == 1){
    n = 0;
    AccountForm.style.display = "block"; //.Account Menu will displayed.
    form.style.display = "none"; // if login form unhide. he will go to hide.
    signup.style.display = "none"; // and here signup form going to hide.
  } 
  else{
    n = 1;
    AccountForm.style.display = "none"; // and then when we click again so the Account Menu going to hide.
  }
})

let sign = document.querySelector("#sign"); // here we torget signup in Account Menu.
let signup = document.querySelector(".signup"); // here we torget signup form.
sign.addEventListener("click",()=>{
  if( n == 0){
    n = 1;
    signup.style.display = "block"; // when click on sigup in Account Menu.form will displayed.
    AccountForm.style.display = "none"; // and here if Account Menu unhide. he will going to hide.
  }
  else{
    n = 0;
    signup.style.display = "none"; // and then when we again click the signup form will going to hide.
  }
})
