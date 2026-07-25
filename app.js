let emailElem = document.getElementById("email");
let myForm = document.getElementById("form");
let emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

function submitHandler(e) {
  try {
    e.preventDefault();

    let email = emailElem.value;
    console.log(email);

    if (!emailElem.value.trim()) {
      console.log("please enter email address");
      return;
    }

    if (!emailRegex.test(email)) {
      throw new Error("email sahi se dal");
    }

    if (emailRegex.test(email)) {
      console.log("form submitted");
    }
  } catch (err) {
    console.log("error -->", err);
  }
}
