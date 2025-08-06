
  // === Login Form Validation ===
  const loginForm = document.getElementById('font');

  loginForm.addEventListener('submit', (event) => {
    event.preventDefault();

    let name = document.getElementById('name').value.trim();
    let email = document.getElementById('email').value.trim();
    let password = document.getElementById('password').value.trim();

    if (!name || !email || !password) {
      alert('Please fill in all fields: Name, Email, and Password.');
      return;
    }

    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      alert('Please enter a valid email format.');
      return;
    }

    console.log("Name: " + name);
    console.log("Email: " + email);
    console.log("Password: " + password);

    loginForm.reset();
  });

  // === Delivery Form Validation ===
  const deliveryForm = document.getElementById("Deliverys");

  deliveryForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const tel = document.getElementById("tel").value.trim();
    const doorNumber = document.getElementById("doornumber").value.trim(); // Updated ID
    const city = document.getElementById("city").value.trim();
    const pincode = document.getElementById("Pincode").value.trim();
    const file = document.getElementById("file").files[0];
    const sweets = document.getElementById("sweetsName").value.trim(); // Updated ID

    if (!name || !tel || !doorNumber || !city || !pincode || !file || !sweets) {
      alert("Please fill in all fields.");
      return;
    }

    if (!/^\d{10}$/.test(tel)) {
      alert("Phone number must be 10 digits.");
      return;
    }

    if (!/^\d{6}$/.test(pincode)) {
      alert("Pincode must be 6 digits.");
      return;
    }

    alert("Delivery details submitted successfully!");
    deliveryForm.reset();
  });








// let forms = document.getElementById('font');
// forms.addEventListener('submit',(event)=>{
//     event.preventDefault();

//     // Get the data
//     let name = document.getElementById('name').value.trim();
//     let email = document.getElementById('email').value.trim(); // Corrected ID
//     let password = document.getElementById('password').value.trim();


//     // Check if any field is empty
//     if (!name || !email || !password) {
//       alert('Please fill in all fields: Name, Email, and Password.');
//       return;
//     }
//     // const mobilePattern = /^[0-9]{10}$/;
//     //       if (usertel.length !== 10 || isNaN(usertel)) {
//     //       alert("Mobile number must be 10 digits.");
//     //       return;
//     //         }
// let emailpat = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// if ( !emailpat.test(email)) {
//           alert('enter correct format');
//           return;
//             }


//     // Log data to console
//     console.log("Name: " + name);
//     console.log("Email: " + email);
//     console.log("Password: " + password);

//     // Reset the form
//     form.reset();
//   });


//   //// Delivery js

//     document.getElementById("Deliverys").addEventListener("submit", function (e) {
//         e.preventDefault(); // Prevent form from submitting

//         // Get form elements
//         const name = document.getElementById("name").value.trim();
//         const tel = document.getElementById("tel").value.trim();
//         const doorNumber = document.getElementById("door number").value.trim();
//         const city = document.getElementById("city").value.trim();
//         const pincode = document.getElementById("Pincode").value.trim();
//         const file = document.getElementById("file").files[0];
//         const sweets = document.getElementById("Sweets Name").value.trim();

//         // Simple validations
//         if (!name || !tel || !doorNumber || !city || !pincode || !file || !sweets) {
//             alert("Please fill in all fields.");
//             return;
//         }

//         if (!/^\d{10}$/.test(tel)) {
//             alert("Phone number must be 10 digits.");
//             return;
//         }

//         if (!/^\d{6}$/.test(pincode)) {
//             alert("Pincode must be 6 digits.");
//             return;
//         }

//         // If all validations pass
//         alert("Delivery details submitted successfully!");
//         // You can now submit data to server using AJAX or FormData if needed
//     });
