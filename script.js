// Fonction de gestion du clic pour afficher une alerte
function handleSocialClick(platform) {
    alert(`Vous avez cliqué sur ${platform}!`);
}
//Fonction  logOut
function logOut() {
    localStorage.removeItem("connectdUser");
    location.replace("index.html")
}
//Fonction Login
function login() {
    var email = inputsValues("Email");
    var pwd = inputsValues("PWD");
    var foundUsers;
    var users = JSON.parse(localStorage.getItem("users") || "[]")
    for (let i = 0; i < users.length; i++) {
        if ((email == users[i].Mail) && (pwd == users[i].Pwd)) {
            foundUsers = users[i];
            console.log("theris foundusers", foundUsers);

            break;
        }
    }
    if (foundUsers) {
        if (foundUsers.Role == "Client") {
            localStorage.setItem("connectdUser", foundUsers.id);
            location.replace("index.html");
        } else if (foundUsers.Role == "Owner") {
            if (foundUsers.Status == "not validated") {
                document.getElementById("checkError").innerHTML = "account not yet validated by admin"
            } else {
                localStorage.setItem("connectdUser", foundUsers.id);
                location.replace("Owner.html");
            }
        }
        else {
            localStorage.setItem("connectdUser", foundUsers.id);
            location.replace("admin.html");
        }
    }
    else {
        document.getElementById("checkError").innerHTML = "please check agin";
        document.getElementById("checkError").style.color = "red";
    }

}
document.addEventListener('DOMContentLoaded', () => {
    birthday();
});

function birthday() {
    const birthdayInput = document.getElementById('Birthday');
    birthdayInput.addEventListener('change', () => {
        const selectedDate = new Date(birthdayInput.value);
        const today = new Date();
        if (selectedDate > today) {
            alert('La date de naissance ne peut pas être dans le futur.');
            birthdayInput.value = ''; // Efface la valeur invalide
        }
    });
}
// function Signup() {
//     var firstName = inputsValues("FN");
//     var lastName = inputsValues("LS");
//     var email = inputsValues("Mail");
//     var pwd = inputsValues("pwd");
//     var Cpwd = inputsValues("Cpwd");
//     var Tel = inputsValues("Tel");
//     var birthday = inputsValues("Birthday");
//     var gender = inputsValues("Gender");
//     var T = JSON.parse(localStorage.getItem('users') || "[]");
//     var isEmailValid = true;
//     for (let i = 0; i < T.length; i++) {
//         if (T[i].Mail == email) {
//             document.getElementById("emailError").innerHTML = "this email already exists,pleae try again"
//             document.getElementById("emailError").style.color = "red"
//             isEmailValid = false;
//             break;
//         }
//         else {
//             document.getElementById("emailError").innerHTML = ""
//         }

//     }

//     var isFirstNameValid = vFn(firstName, 3);
//     validUser(isFirstNameValid, "FN should have at least 3 charac", "firstNameError");
//     var isLastNameValid = vFn(lastName, 4);
//     validUser(isLastNameValid, "last should have at least 4 charac", "lastNameError");
//     var isPwdValid = vFn(pwd, 5);
//     validUser(isPwdValid, "Pwd should have at least 5 charac", "PwdError");
//     var isTelValid = vTel(Tel, 8);
//     validUser(isTelValid, "Tel should have at least 8 number", "TelError");
//     var isCpwdValid = confPwd(pwd, Cpwd);
//     validUser(isCpwdValid, "Cpwd === pwd", "CpwdError");
//     // Récupération de l'image
//     const fileInput = document.getElementById("customAvatar");
//     let avatarBase64 = null;

//     if (fileInput.files.length > 0) {
//         const file = fileInput.files[0];
//         const reader = new FileReader();

//         reader.onload = function (e) {
//             avatarBase64 = e.target.result;
//         }
//     }
//         if (isFirstNameValid == true && isLastNameValid && isPwdValid && isCpwdValid && isTelValid && isEmailValid) {
//             var obj = {
//                 id: generateId(T),
//                 FN: firstName,
//                 LS: lastName,
//                 Mail: email,
//                 Pwd: pwd,
//                 Cpwd: Cpwd,
//                 Tel: Tel,
//                 Birthday: birthday,
//                 Gender: gender,
//                 Avatar: avatarBase64, // Enregistrement de l'image
//                 Role: "Client"
//             }
//             T.push(obj);
//             localStorage.setItem('users', JSON.stringify(T))
//             displayPreview(avatarBase64);
//         }
//         alert("Inscription réussie !");
//         location.reload();
//     }
//function image 


function Signup() {
    // Récupération des valeurs du formulaire
    var firstName = inputsValues("FN");
    var lastName = inputsValues("LS");
    var email = inputsValues("Mail");
    var pwd = inputsValues("Pwd");
    var cpwd = inputsValues("Cpwd");
    var Tel = inputsValues("Tel");
    var birthday = inputsValues("Birthday");
    var gender = inputsValues("Gender");

    // Liste des utilisateurs existants
    var T = JSON.parse(localStorage.getItem("users") || "[]");

    // Validation de l'e-mail
    var isEmailValid = true;
    for (let i = 0; i < T.length; i++) {
        if (T[i].Mail === email) {
            document.getElementById("emailError").innerText = "This email already exists, please try again.";
            isEmailValid = false;
            break;
        } else {
            document.getElementById("emailError").innerText = "";
        }
    }

    // Validation des champs
    var isFirstNameValid = vFn(firstName, 3);
    validUser(isFirstNameValid, "First Name should have at least 3 characters.", "firstNameError");

    var isLastNameValid = vFn(lastName, 4);
    validUser(isLastNameValid, "Last Name should have at least 4 characters.", "lastNameError");

    var isPwdValid = vFn(pwd, 5);
    validUser(isPwdValid, "Password should have at least 5 characters.", "PwdError");

    var isCpwdValid = confPwd(pwd, cpwd);
    validUser(isCpwdValid, "Passwords do not match.", "CpwdError");

    var isTelValid = vTel(Tel, 8);
    validUser(isTelValid, "Phone number should have 8 digits.", "TelError");

    // Vérification si toutes les validations initiales réussissent
    if (!(isFirstNameValid && isLastNameValid && isPwdValid && isCpwdValid && isTelValid && isEmailValid)) {
        alert("Please correct the errors before signing up.");
        return;
    }

    // Vérification et conversion de l'image
    const fileInput = document.getElementById("customAvatar");
    if (fileInput.files.length > 0) {
        const file = fileInput.files[0];
        const reader = new FileReader();

        reader.onload = function (e) {
            const avatarBase64 = e.target.result;

            // Création de l'utilisateur si toutes les validations réussissent
            var obj = {
                id: generateId(T),
                FN: firstName,
                LS: lastName,
                Mail: email,
                Pwd: pwd,
                Cpwd: cpwd,
                Tel: Tel,
                Birthday: birthday,
                Gender: gender,
                Role: "Client",
                Avatar: avatarBase64 // Enregistrement de l'image convertie
            };

            // Enregistrement de l'utilisateur dans le localStorage
            T.push(obj);
            localStorage.setItem("users", JSON.stringify(T));

            // Affichage du message de succès
            alert("Inscription réussie !");
            location.reload();
        };

        reader.onerror = function () {
            alert("Erreur lors du traitement de l'image.");
        };

        reader.readAsDataURL(file); // Conversion de l'image en Base64
    } else {
        alert("Veuillez sélectionner une image.");
    }
}

// function Signup() {
//     // Récupération des valeurs du formulaire
//     var firstName = inputsValues("FN");
//     var lastName = inputsValues("LS");
//     var email = inputsValues("Mail");
//     var pwd = inputsValues("Pwd");
//     var cpwd = inputsValues("Cpwd");
//     var Tel = inputsValues("Tel");
//     var birthday = inputsValues("Birthday");
//     var gender = inputsValues("Gender");

//     // Liste des utilisateurs existants
//     var T = JSON.parse(localStorage.getItem("users") || "[]");

//     // Validation de l'e-mail
//     var isEmailValid = true;
//     for (let i = 0; i < T.length; i++) {
//         if (T[i].Mail === email) {
//             document.getElementById("emailError").innerText = "This email already exists, please try again.";
//             isEmailValid = false;
//             break;
//         } else {
//             document.getElementById("emailError").innerText = "";
//         }
//     }

//     // Validation des champs
//     var isFirstNameValid = vFn(firstName, 3);
//     validUser(isFirstNameValid, "First Name should have at least 3 characters.", "firstNameError");
//     var isLastNameValid = vFn(lastName, 4);
//     validUser(isLastNameValid, "Last Name should have at least 4 characters.", "lastNameError");
//     var isPwdValid = vFn(pwd, 5);
//     validUser(isPwdValid, "Password should have at least 5 characters.", "PwdError");
//     var isCpwdValid = confPwd(pwd, cpwd);
//     validUser(isCpwdValid, "Passwords do not match.", "CpwdError");
//     var isTelValid = vTel(Tel, 8);
//     validUser(isTelValid, "Phone number should have 8 digits.", "TelError");

//     // Vérification et conversion de l'image
//     const fileInput = document.getElementById("customAvatar");

//     if (fileInput.files.length > 0) {
//         const file = fileInput.files[0];
//         const reader = new FileReader();

//         reader.onload = function (e) {
//             const avatarBase64 = e.target.result;

//             // Création de l'utilisateur si toutes les validations réussissent
//             if (isFirstNameValid && isLastNameValid && isPwdValid && isCpwdValid && isTelValid && isEmailValid) {
//                 var obj = {
//                     id: generateId(T),
//                     FN: firstName,
//                     LS: lastName,
//                     Mail: email,
//                     Pwd: pwd,
//                     Cpwd: cpwd,
//                     Tel: Tel,
//                     Birthday: birthday,
//                     Gender: gender,
//                     Role: "Client",
//                     Avatar: avatarBase64 // Enregistrement de l'image convertie
//                 };

//                 T.push(obj);
//                 localStorage.setItem("users", JSON.stringify(T));
//                 alert("Signup successful!");
//                 displayPreview(avatarBase64); // Afficher l'aperçu de l'image
//             }
//         }

//         reader.readAsDataURL(file); // Conversion de l'image en Base64
//     } else {
//         alert("Please select an image.");
//     }
//     alert("Inscription réussie !");
//     location.reload();
// }


function displayPreview(imageBase64) {
    const previewDiv = document.getElementById("preview");
    previewDiv.innerHTML = `<img src="${imageBase64}" alt="Avatar" style="width: 100px; height: 100px; border-radius: 50%;">`;
}
// function  AdminSignupAdmin() {
//     var Name = inputsValues("FN");
//     var email = inputsValues("Mail");
//     var pwd = inputsValues("pwd");
//     var T = JSON.parse(localStorage.getItem('users') || "[]");
//     var isEmailValid = true;
//     for (let i = 0; i < T.length; i++) {
//       if (T[i].Mail == email) {
//         document.getElementById("emailErrorAdmin").innerHTML = "this email already exists,pleae try again"
//         document.getElementById("emailErrorAdmin").style.color = "red"
//         isEmailValid = false;
//         break;
//       }
//       else {
//         document.getElementById("emailErrorAdmin").innerHTML = ""
//       }

//     }

//     var isNameValid = vFn(Name, 3);
//     validUser(isNameValid, "FN should have at least 3 charac", "NameErrorAdmin");
//     var isPwdValid = vFn(pwd, 5);
//     validUser(isPwdValid, "Pwd should have at least 5 charac", "PwdErrorAdmin");
//     if (isNameValid == true && isPwdValid &&isEmailValid) {
//       var obj = {
//         id: generateId(T),
//         FN: Name,
//         Mail: email,
//         Pwd: pwd,
//         Role: "Admin"
//       }
//       T.push(obj);
//       localStorage.setItem('users', JSON.stringify(T))
//     }

//     alert("Inscription réussie !");
//     location.reload();
// }
function SignupAdmin() {
    var firstName = inputsValues("FN");
    var lastName = inputsValues("LS");
    var email = inputsValues("Mail");
    var pwd = inputsValues("Pwd");
    var Cpwd = inputsValues("Cpwd");
    var Tel = inputsValues("Tel");
    var birthday = inputsValues("Birthday");
    var gender = inputsValues("Gender");
    var T = JSON.parse(localStorage.getItem('users') || "[]");
    var isEmailValid = true;
    for (let i = 0; i < T.length; i++) {
        if (T[i].Mail == email) {
            document.getElementById("emailErrorAdmin").innerHTML = "this email already exists,pleae try again"
            document.getElementById("emailErrorAdmin").style.color = "red"
            isEmailValid = false;
            break;
        }
        else {
            document.getElementById("emailErrorAdmin").innerHTML = ""
        }

    }

    var isFirstNameValid = vFn(firstName, 3);
    validUser(isFirstNameValid, "FN should have at least 3 charac", "firstNameErrorAdmin");
    var isLastNameValid = vFn(lastName, 4);
    validUser(isLastNameValid, "last should have at least 4 charac", "lastNameErrorAdmin");
    var isPwdValid = vFn(pwd, 5);
    validUser(isPwdValid, "Pwd should have at least 5 charac", "PwdErrorAdmin");
    var isCpwdValid = confPwd(pwd, Cpwd);
    validUser(isCpwdValid, "Cpwd === pwd", "CpwdErrorAdmin");
    var isTelValid = vTel(Tel, 8);
    validUser(isTelValid, "Tel should have at least 8 number", "TelErrorAdmin");
    // Vérification et conversion de l'image
    const fileInput = document.getElementById("customAvatar");
    if (fileInput.files.length > 0) {
        const file = fileInput.files[0];
        const reader = new FileReader();

        reader.onload = function (e) {
            const avatarBase64 = e.target.result;
            if (isFirstNameValid == true && isLastNameValid && isPwdValid && isTelValid && isEmailValid) {
                var obj = {
                    id: generateId(T),
                    FN: firstName,
                    LS: lastName,
                    Mail: email,
                    Pwd: pwd,
                    Cpwd: Cpwd,
                    Tel: Tel,
                    Birthday: birthday,
                    Gender: gender,
                    Avatar: avatarBase64,// Enregistrement de l'image convertie
                    Role: "Admin"
                }
                T.push(obj);
                localStorage.setItem("users", JSON.stringify(T));
                alert("Signup successful!");
                displayPreview(avatarBase64); // Afficher l'aperçu de l'image
            }
        }
        reader.readAsDataURL(file); // Conversion de l'image en Base64
    } else {
        alert("Please select an image.");
    }
    alert("Inscription réussie !");
    location.reload();
}

function signupOwner() {
    var T = JSON.parse(localStorage.getItem('users') || "[]");
    var firstName = inputsValues("FN");
    var lastName = inputsValues("LS");
    var email = inputsValues("Mail");
    var pwd = inputsValues("Pwd");
    var gender = inputsValues("Gender");

    var Tel = inputsValues("Tel");

    var isEmailValid = true;

    // Check if email is already taken
    for (let i = 0; i < T.length; i++) {
        if (T[i].Mail == email) {
            document.getElementById("emailErrorOwner").innerHTML = "This email already exists, please try again.";
            document.getElementById("emailErrorOwner").style.color = "red";
            isEmailValid = false;
            break;
        } else {
            document.getElementById("emailErrorOwner").innerHTML = "";
        }
    }

    // Validate other inputs


    var isFirstNameValid = vFn(firstName, 3);
    validUser(isFirstNameValid, "First name should have at least 3 characters", "firstNameErrorOwner");

    var isLastNameValid = vFn(lastName, 4);
    validUser(isLastNameValid, "Last name should have at least 4 characters", "lastNameErrorOwner");

    var isPwdValid = vFn(pwd, 5);
    validUser(isPwdValid, "Password should have at least 5 characters", "PwdErrorOwner");

    var isTelValid = vTel(Tel, 8);
    validUser(isTelValid, "Phone number should have at least 8 digits", "TelErrorOwner");

    // Check if the file is selected
    var fileInput = document.getElementById("fileInput");
    if (fileInput.files.length > 0) {
        const file = fileInput.files[0];
        const reader = new FileReader();

        reader.onload = function (e) {
            const avatarBase64 = e.target.result;

            if (isFirstNameValid && isLastNameValid && isPwdValid && isTelValid && isEmailValid) {
                var obj = {
                    id: generateId(T),
                    FN: firstName,
                    LS: lastName,
                    Mail: email,
                    Pwd: pwd,
                    Gender: gender,
                    Tel: Tel,
                    Role: "Owner",
                    Avatar: avatarBase64, // Save the image as Base64
                    Status: "not validated"
                }
                T.push(obj);
                localStorage.setItem("users", JSON.stringify(T));
                alert("Signup successful!");
                displayPreview(avatarBase64); // Afficher l'aperçu de l'image
            }
        }
        reader.readAsDataURL(file); // Conversion de l'image en Base64
    } else {
        alert("Please select an image.");
    }
    alert("Inscription réussie !");
    location.reload();
}

function inputsValues(z) {
    return document.getElementById(z).value
}
function generateId(T) {
    var idMax;
    if (T.length == 0) {
        idMax = 0;
    } else {

        idMax = T[0].id;
        for (let i = 1; i < T.length; i++) {
            if (T[i].id > idMax) {
                idMax = (T[i].id);
            }
        }
    }

    return (idMax + 1);
}

function vFn(ch, nb) {

    return (ch.length >= nb);
}
function vTel(x, nb) {

    return (x.length == nb);
}
function confPwd(ch1, ch2) {

    return (ch1 == ch2);

}

function pricVal(x, nb) {
    return (Number(x) > nb);
}
function MaxRoom(x, nb) {
    return (Number(x) <= nb);
}

function validUser(x, msg, id) {
    if (x == false) {
        document.getElementById(id).innerHTML = msg;
        document.getElementById(id).style.color = "red";

    }
    else {
        document.getElementById(id).innerHTML = ""
    }
}

function profile() {
    // Récupérer l'utilisateur connecté
    var connectedUserId = localStorage.getItem("connectdUser");

    if (!connectedUserId) {
        console.error("Aucun utilisateur connecté trouvé dans localStorage.");
        return;
    }

    // Recherche de l'utilisateur dans les données
    var foundUser = searchObjByIdAndKey(connectedUserId, "users");

    if (!foundUser) {
        console.error("Utilisateur non trouvé dans la liste des utilisateurs.");
        return;
    }

    // Vérifier et mettre à jour les éléments du DOM
    var avatarElement = document.getElementById("AvatarconnectdUser");
    if (avatarElement) {
        avatarElement.innerHTML = `<img src="${foundUser.Avatar}" alt="User Avatar" class="img-fluid " style="max-width: 300px;">`;
    } else {
        console.warn("Élément AvatarconnectdUser non trouvé dans le DOM.");
    }

    var nameElement = document.getElementById("NameconnectdUser");
    if (nameElement) {
        nameElement.textContent = foundUser.FN;
    } else {
        console.warn("Élément NameconnectdUser non trouvé dans le DOM.");
    }

    var emailElement = document.getElementById("EmailconnectdUser");
    if (emailElement) {
        emailElement.textContent = foundUser.Mail;
    } else {
        console.warn("Élément EmailconnectdUser non trouvé dans le DOM.");
    }

    var telElement = document.getElementById("TelconnectdUser");
    if (telElement) {
        telElement.textContent = foundUser.Tel;
    } else {
        console.warn("Élément TelconnectdUser non trouvé dans le DOM.");
    }
}
function editProfile() {

    var connectdUser = localStorage.getItem("connectdUser");
    var usersProfile = searchObjByIdAndKey(connectdUser, 'users');
    var content = `
        <div class="login_form_inner">
          <div class="row login_form">
            <div class="col-md-12 form-group">
              <input type="email" class="form-control" id="newMail" value="${usersProfile.Mail}">
            </div>
            <div class="col-md-12 form-group">
              <input type="number" class="form-control" id="newTel" value="${usersProfile.Tel}">
            </div>
            <div class="col-md-12 form-group d-grid gap-2  mx-auto">
              <button type="submit" value="submit" class="primary-btn" onclick="enregisterEditProfile(${connectdUser})">Confirm Edit</button>
        
            </div>
          </div>
        </div>`;
    document.getElementById("editUsersProfile").innerHTML = content;
}
function enregisterEditProfile(id) {
    var users = JSON.parse(localStorage.getItem('users') || "[]");
    var newMail = document.getElementById('newMail').value;
    var newTel = document.getElementById('newTel').value;

    for (let i = 0; i < users.length; i++) {
        if (id == users[i].id) {
            users[i].Mail = newMail;
            users[i].Tel = newTel;
            break;
        }
    }

    localStorage.setItem('users', JSON.stringify(users));
    location.reload();
}

function searchObjByIdAndKey(x, Key) {
    var T = JSON.parse(localStorage.getItem(Key) || "[]")
    var foundObj = {};
    for (let i = 0; i < T.length; i++) {
        if (T[i].id == x) {
            foundObj = T[i];
            break;
        }

    }
    return (foundObj);
}

function search() {
    var MaisonsHotesTab = JSON.parse(localStorage.getItem("MaisonsHotes") || "[]");
    var nameHouse = document.getElementById('namehouse').value.trim().toLowerCase();  // Convertir en minuscule
    // var nameHouse = document.getElementById('adresshouse').value.trim().toLowerCase();
    var content = "";

    for (let i = 0; i < MaisonsHotesTab.length; i++) {
        // Comparer les noms de manière insensible à la casse
        if (MaisonsHotesTab[i].Mname.toLowerCase().includes(nameHouse)) {
            content = content +
                ` <div style="margin-top: 20px;"> 
                <div class="col-lg-4 col-md-6 align-self-center mb-30 properties-items col-md-6 adv">
                  <div class="item">
                    <a href="Room.html"><img src="assets/images/property-01.jpg" alt=""></a>
                    <span class="category">${MaisonsHotesTab[i].Mname}</span>
                    <h6>DT${MaisonsHotesTab[i].PrixNuit}</h6>
                    <h4><a href="Room.html">${MaisonsHotesTab[i].Maddress}</a></h4>
                    <ul>
                      <li>Bedrooms: <span>${MaisonsHotesTab[i].StockRoom}</span></li>
                      <li>Bathrooms: <span>${MaisonsHotesTab[i].StockRoom}</span></li>
                      <li>Area: <span>545m2</span></li>
                      <li>Floor: <span>3</span></li>
                      <li>Parking: <span>6 spots</span></li>
                    </ul>
                    <div class="main-button">
                      <a onclick="regesterIdHouse(${MaisonsHotesTab[i].id})">Schedule a visit</a>
                    </div>
                  </div>
                </div>
                    </div> `
        }
    }

    // Afficher les résultats
    document.getElementById("searchHouse").innerHTML = content;
}

// function Maison() {
//     var connectdUser = localStorage.getItem("connectdUser");
//     var foundUsers = searchObjByIdAndKey(connectdUser, "users");
//     document.getElementById("MaisonsHôtesNameconnectdUser").innerHTML = foundUsers.Mname;
//     document.getElementById("MaisonsHôtesAddressconnectdUser").innerHTML = foundUsers.Maddress;
// }
function addMaisonHotes() {
    var connectdUser = localStorage.getItem("connectdUser");
    // Récupérer les valeurs du formulaire
    var price = document.getElementById("PrixNuit").value;
    var ville = document.getElementById("Ville").value;
    var stock = document.getElementById("StockRoom").value;
    var category = document.getElementById("Category").value;
    var description = document.getElementById("exampleFormControlTextarea1").value;
    var MaisonsHotesName = document.getElementById("Mname").value;
    var MaisonsHotesaddress = document.getElementById("Maddress").value;

    // Récupérer l'image
    var imageHouseInput = document.getElementById("imageHouse");
    var imageFile = imageHouseInput.files[0];

    if (imageFile) {
        var reader = new FileReader();

        reader.onloadend = function () {
            var imageBase64 = reader.result; // image en base64

            // Valider les prix et le stock
            var isPriceValid = pricVal(price, 0);
            validUser(isPriceValid, "Price must be greater than 0", "priceError");
            var isStockValid = MaxRoom(stock, 5);
            validUser(isStockValid, "Stock must be greater than 5", "stockError");

            var MaisonsHotesTab = JSON.parse(localStorage.getItem('MaisonsHotes') || "[]");

            var isMaisonsHotesNameValid = true;
            for (let i = 0; i < MaisonsHotesTab.length; i++) {
                if (MaisonsHotesTab[i].Mname === MaisonsHotesName) {
                    document.getElementById("MaisonsHôtesNameError").innerText = "This Name already exists, please try again.";
                    isMaisonsHotesNameValid = false;
                    break;
                } else {
                    document.getElementById("MaisonsHôtesNameError").innerText = "";
                }
            }

            // Si toutes les validations passent, enregistrer les données
            if (isStockValid && isPriceValid && isMaisonsHotesNameValid) {
                var MaisonsHôtes = {
                    id: generateId(MaisonsHotesTab),
                    Mname: MaisonsHotesName,
                    Maddress: MaisonsHotesaddress,
                    PrixNuit: price,
                    Ville: ville,
                    StockRoom: stock,
                    Category: category,
                    Description: description,
                    ImageHouse: imageBase64,  // Ajouter l'image en base64
                    OwnerId: connectdUser
                };

                MaisonsHotesTab.push(MaisonsHôtes);
                localStorage.setItem('MaisonsHotes', JSON.stringify(MaisonsHotesTab));

                alert("Maison d'Hôtes ajoutée avec succès!");
            }

            location.replace("index.html");
        };

        reader.readAsDataURL(imageFile); // Lire le fichier image comme base64
    } else {
        alert("Veuillez sélectionner une image.");
    }
}

// function addMaisonHotes() {
//     var connectdUser = localStorage.getItem("connectdUser");
//     // Retrieve form input values
//     var price = document.getElementById("PrixNuit").value;
//     var ville = document.getElementById("Ville").value;
//     var stock = document.getElementById("StockRoom").value;
//     var category = document.getElementById("Category").value;
//     var description = document.getElementById("exampleFormControlTextarea1").value;
//     var MaisonsHotesName = document.getElementById("Mname").value;
//     var MaisonsHotesaddress = document.getElementById("Maddress").value;
//     // Validate the price and stock
//     // var isMaisonsHôtesNameValid = vFn(MaisonsHôtesName, 2);
//     // validUser(isMaisonsHôtesNameValid, "Name must be more than 2 characters", "MaisonsHôtesNameError");
//     var isPriceValid = pricVal(price, 0);
//     validUser(isPriceValid, "Price must be greater than 0", "priceError");
//     var isStockValid = MaxRoom(stock, 5);
//     validUser(isStockValid, "Stock must be greater than 5", "stockError");

//     var MaisonsHotesTab = JSON.parse(localStorage.getItem('MaisonsHotes') || "[]");

//     var isMaisonsHotesNameValid = true;
//     for (let i = 0; i < MaisonsHotesTab.length; i++) {
//         if (MaisonsHotesTab[i].Mname === MaisonsHotesName) {
//             document.getElementById("MaisonsHôtesNameError").innerText = "This Name already exists, please try again.";
//             isMaisonsHotesNameValid = false;
//             break;
//         } else {
//             document.getElementById("MaisonsHôtesNameError").innerText = "";
//         }
//     }
//     // If all validations pass, proceed with saving the data
//     if (isStockValid && isPriceValid && isMaisonsHotesNameValid) {

//         // Create the new Maison d'Hôtes object
//         var MaisonsHôtes = {
//             id: generateId(MaisonsHotesTab),
//             Mname: MaisonsHotesName,
//             Maddress: MaisonsHotesaddress,
//             PrixNuit: price,
//             Ville: ville,
//             StockRoom: stock,
//             Category: category,
//             Description: description,
//             OwnerId: connectdUser
//         };

//         // Add the new Maison d'Hôtes to the array and save it to localStorage
//         MaisonsHotesTab.push(MaisonsHôtes);
//         localStorage.setItem('MaisonsHotes', JSON.stringify(MaisonsHotesTab));

//         // Optionally, you can reset the form or provide feedback
//         alert("Maison d'Hôtes added successfully!");
//     }

//     location.replace("addRoom.html")

// }

// function addRoomHouse() {
//     var IdHouse= localStorage.getItem("HouseId");
//     var foundUsers = searchObjByIdMaisonAndKey(IdHouse, "MaisonsHotes");
//     var MaisonsHotesId =foundUsers.id;
//     // Récupérer les valeurs des champs du formulaire
//     var price = document.getElementById("PrixNuitRoom").value;
//     var capacite = document.getElementById("CapaciteRoom").value;
//     var category = document.getElementById("Category").value;
//     var description = document.getElementById("Description").value;

//     // Validation des champs
//     if (!price || !capacite || !category || !description) {
//         alert("Veuillez remplir tous les champs obligatoires.");
//         return;
//     }

//     // Validation du prix
//     var isPriceValid = pricVal(price, 0);
//     if (!isPriceValid) {
//         validUser(isPriceValid, "Price must be greater than 0", "priceError");
//         return;
//     }

//     // Vérification des images
//     var fileInput = document.getElementById("roomImages");
//     if (!fileInput || fileInput.files.length < 3) {
//         alert("Veuillez sélectionner au moins 3 images.");
//         return;
//     }

//     // Charger les données des chambres existantes
//     var RoomTab = JSON.parse(localStorage.getItem("Room") || "[]");

//     // Conversion des images en Base64
//     var imagesBase64 = [];
//     var fileCount = Math.min(fileInput.files.length, 3); // Limiter à 3 fichiers
//     var filesProcessed = 0;

//     // Fonction pour traiter une image
//     function processImage(file, index) {
//         var reader = new FileReader();
//         reader.onload = function (e) {
//             imagesBase64[index] = e.target.result;
//             filesProcessed++;

//             // Lorsque toutes les images sont traitées
//             if (filesProcessed === fileCount) {
//                 // Création de l'objet Room
//                 var Room = {
//                     id: generateId(RoomTab),
//                     PrixNuit: price,
//                     RoomNumber: generateRoom(RoomTab),
//                     CapaciteRoom: capacite,
//                     Category: category,
//                     Description: description,
//                     RoomImages: imagesBase64, // Tableau contenant les images en Base64
//                     MaisonsHotesId: MaisonsHotesId,
//                 };

//                 // Ajout de la nouvelle chambre dans le tableau et enregistrement dans localStorage
//                 RoomTab.push(Room);
//                 localStorage.setItem("Room", JSON.stringify(RoomTab));

//                 alert("Ajout de la chambre réussi !");
//                 location.replace("index.html");
//             }
//         };
//         reader.readAsDataURL(file);
//     }

//     // Traitement des fichiers
//     for (var i = 0; i < fileCount; i++) {
//         var file = fileInput.files[i];
//         if (file) {
//             processImage(file, i);
//         } else {
//             alert("Erreur lors de la lecture du fichier.");
//             return;
//         }
//     }
// }

function addRoom() {
    // Charger les données des chambres existantes depuis le localStorage
    var RoomTab = JSON.parse(localStorage.getItem('Room') || "[]");

    // var MaisonsHotesTab = JSON.parse(localStorage.getItem('MaisonsHotes') || "[]");

    // Récupérer les informations de la maison actuelle
    var IdHouse = localStorage.getItem("HouseId");
    var MaisonsHotesId = IdHouse;

    // Trouver la maison dans le tableau des maisons
    // var foundHouse = MaisonsHotesTab.find(house => house.id === MaisonsHotesId);
    // if (!foundHouse) {
    //     alert("Maison introuvable !");
    //     return;
    // }
    var foundHouse = searchObjByIdAndKey(MaisonsHotesId, 'MaisonsHotes')
    if (!foundHouse) {
        alert("Maison introuvable !");
        return;
    }

    // Récupérer les champs du formulaire
    var price = document.getElementById("PrixNuitRoom").value;
    var capacite = document.getElementById("CapaciteRoom").value;
    var category = document.getElementById("Category").value;
    var description = document.getElementById("Description").value;

    // Validation des champs
    if (!price || !capacite || !category || !description) {
        alert("Veuillez remplir tous les champs obligatoires.");
        return;
    }

    // Validation du prix
    if (parseFloat(price) <= 0) {
        alert("Le prix doit être supérieur à 0.");
        return;
    }

    // Vérification des images
    var fileInput = document.getElementById("roomImages");
    if (!fileInput || fileInput.files.length < 3) {
        alert("Veuillez sélectionner au moins 3 images.");
        return;
    }

    // Vérifier que la maison n'a pas déjà atteint la limite de 5 chambres
    var existingRooms = RoomTab.filter(room => room.MaisonsHotesId === MaisonsHotesId);
    if (existingRooms.length >= 5) {
        alert("Chaque maison ne peut pas dépasser 5 chambres.");
        return;
    }

    // Générer le numéro de chambre
    var newRoomNumber = generateRoom(RoomTab, MaisonsHotesId);

    // Vérifier si le RoomNumber dépasse le StockRoom
    if (newRoomNumber > foundHouse.StockRoom) {
        alert(`Le numéro de chambre (${newRoomNumber}) dépasse le stock disponible (${foundHouse.StockRoom}).`);
        return;
    }

    // Conversion des images en Base64
    var imagesBase64 = [];
    var fileCount = Math.min(fileInput.files.length, 3); // Limiter à 3 images
    var filesProcessed = 0;

    for (var i = 0; i < fileCount; i++) {
        var file = fileInput.files[i];
        var reader = new FileReader();

        reader.onload = function (e) {
            imagesBase64.push(e.target.result);
            filesProcessed++;

            // Lorsque toutes les images sont converties
            if (filesProcessed === fileCount) {
                // Générer un nouvel objet Room
                var newRoom = {
                    id: generateIdRoom(RoomTab),
                    PrixNuit: price,
                    RoomNumber: newRoomNumber,
                    CapaciteRoom: capacite,
                    Category: category,
                    Description: description,
                    RoomImages: imagesBase64,
                    MaisonsHotesId: MaisonsHotesId
                };

                // Ajouter la chambre et sauvegarder
                RoomTab.push(newRoom);
                localStorage.setItem("Room", JSON.stringify(RoomTab));

                alert("Ajout de la chambre réussi !");
                location.replace("index.html");
            }
        };

        reader.onerror = function () {
            alert("Erreur lors de la lecture du fichier.");
        };

        reader.readAsDataURL(file);
    }
}


// Room vrai

// function addRoom() {
//     // Charger les données des chambres existantes depuis le localStorage
//     var RoomTab = JSON.parse(localStorage.getItem('Room') || "[]");

//     // Récupérer les informations de la maison actuelle
//     // var foundHouse = searchHouseNameAndKey();
//     // if (!foundHouse) {
//     //     alert("Aucune maison sélectionnée !");
//     //     return;
//     // }
//     var IdHouse = localStorage.getItem("HouseId");
//     var MaisonsHotesId = IdHouse;

//     // Récupérer les champs du formulaire
//     var price = document.getElementById("PrixNuitRoom").value;
//     var capacite = document.getElementById("CapaciteRoom").value;
//     var category = document.getElementById("Category").value;
//     var description = document.getElementById("Description").value;

//     // Validation des champs
//     if (!price || !capacite || !category || !description) {
//         alert("Veuillez remplir tous les champs obligatoires.");
//         return;
//     }

//     // Validation du prix
//     if (parseFloat(price) <= 0) {
//         alert("Le prix doit être supérieur à 0.");
//         return;
//     }

//     // Vérification des images
//     var fileInput = document.getElementById("roomImages");
//     if (!fileInput || fileInput.files.length < 3) {
//         alert("Veuillez sélectionner au moins 3 images.");
//         return;
//     }

//     // Vérifier que la maison n'a pas déjà atteint la limite de 5 chambres
//     var existingRooms = RoomTab.filter(room => room.MaisonsHotesId === MaisonsHotesId);
//     if (existingRooms.length >= 5) {
//         alert("Chaque maison ne peut pas dépasser 5 chambres.");
//         return;
//     }

//     // Conversion des images en Base64
//     var imagesBase64 = [];
//     var fileCount = Math.min(fileInput.files.length, 3); // Limiter à 3 images
//     var filesProcessed = 0;

//     for (var i = 0; i < fileCount; i++) {
//         var file = fileInput.files[i];
//         var reader = new FileReader();

//         reader.onload = function (e) {
//             imagesBase64.push(e.target.result);
//             filesProcessed++;

//             // Lorsque toutes les images sont converties
//             if (filesProcessed === fileCount) {
//                 // Générer un nouvel objet Room
//                 var newRoom = {
//                     id: generateIdRoom(RoomTab),
//                     PrixNuit: price,
//                     RoomNumber: generateRoom(RoomTab, MaisonsHotesId),
//                     CapaciteRoom: capacite,
//                     Category: category,
//                     Description: description,
//                     RoomImages: imagesBase64,
//                     MaisonsHotesId: MaisonsHotesId
//                 };

//                 // Ajouter la chambre et sauvegarder
//                 RoomTab.push(newRoom);
//                 localStorage.setItem("Room", JSON.stringify(RoomTab));

//                 alert("Ajout de la chambre réussi !");
//                 location.replace("index.html");
//             }
//         };

//         reader.onerror = function () {
//             alert("Erreur lors de la lecture du fichier.");
//         };

//         reader.readAsDataURL(file);
//     }
// }


// Fonction pour générer un ID unique
function generateIdRoom(RoomTab) {
    return RoomTab.length > 0 ? Math.max(...RoomTab.map(room => room.id)) + 1 : 1;
}

// Fonction pour générer le numéro de chambre
function generateRoom(RoomTab, MaisonsHotesId) {
    var roomsForHouse = RoomTab.filter(room => room.MaisonsHotesId === MaisonsHotesId);
    return roomsForHouse.length + 1;
}




function searchObjByIdMaisonAndKey(x, Key) {
    var T = JSON.parse(localStorage.getItem(Key) || "[]")
    var foundObj = {};
    for (let i = 0; i < T.length; i++) {
        if (T[i].OwnerId == x) {
            foundObj = T[i];
            break;
        }

    }
    return (foundObj);
}
// function addRoomHouse() {
//     var connectdUser = localStorage.getItem("connectdUser");
//     var foundUsers = searchObjByIdMaisonAndKey(connectdUser, "MaisonsHotes");
//     var MaisonsHotesId = foundUsers.id;
//     // Récupérer les valeurs des champs du formulaire
//     var price = document.getElementById("PrixNuitRoom").value;
//     var capacite = document.getElementById("CapaciteRoom").value;
//     var category = document.getElementById("Category").value;
//     var description = document.getElementById("Description").value;

//     // Validation des champs
//     if (!price || !capacite || !category || !description) {
//         alert("Veuillez remplir tous les champs obligatoires.");
//         return;
//     }

//     // Validation du prix
//     var isPriceValid = pricVal(price, 0);
//     if (!isPriceValid) {
//         validUser(isPriceValid, "Price must be greater than 0", "priceError");
//         return;
//     }

//     // Vérification des images
//     var fileInput = document.getElementById("roomImages");
//     if (!fileInput || fileInput.files.length < 3) {
//         alert("Veuillez sélectionner au moins 3 images.");
//         return;
//     }

//     // Charger les données des chambres existantes
//     var RoomTab = JSON.parse(localStorage.getItem("Room") || "[]");

//     // Conversion des images en Base64 (sans Promise.all)
//     var imagesBase64 = [];
//     var fileCount = fileInput.files.length >= 3 ? 3 : fileInput.files.length; // Limiter à 3 fichiers
//     for (var i = 0; i < fileCount; i++) {
//         var file = fileInput.files[i];
//         if (file) {
//             var reader = new FileReader();
//             reader.onload = (function (index) {
//                 return function (e) {
//                     imagesBase64[index] = e.target.result;

//                     // Si toutes les images sont converties
//                     if (imagesBase64.length === fileCount && !imagesBase64.includes(undefined)) {
//                         // Création de l'objet Room
//                         var Room = {
//                             id: generateId(RoomTab),
//                             PrixNuit: price,
//                             RoomNumber: generateRoom(RoomTab),
//                             CapaciteRoom: capacite,
//                             Category: category,
//                             Description: description,
//                             RoomImages: imagesBase64, // Tableau contenant 3 images en Base64
//                             MaisonsHotesId: MaisonsHotesId,
//                         };

//                         // Ajout de la nouvelle chambre dans le tableau et enregistrement dans localStorage
//                         RoomTab.push(Room);
//                         localStorage.setItem("Room", JSON.stringify(RoomTab));

//                         alert("Ajout de la chambre réussi !");
//                         location.replace("index.html");
//                     }
//                 };
//             });
//             reader.readAsDataURL(file);
//         } else {
//             alert("Erreur lors de la lecture du fichier.");
//             return;
//         }
//     }
// }

condition


// function nameMyHouse() {
//     var MyHouse = searchObjHouseAndKey(); // Récupération de l'objet des maisons
//     var options = ""; // Initialisation des options pour le select
//     for (let i = 0; i < MyHouse.length; i++) {
//         // Ajout des options pour chaque maison
//         options += `<option value="${MyHouse[i].Mname}">${MyHouse[i].Mname}</option>`;
//     }
//     // Construction de la liste déroulante complète
//     var content = `
//         <select class="form-select" id="HouseName" aria-label="Name Maison d'Hotes">
//             <option selected disabled="disabled">Name Maison d'Hotes</option>
//             ${options}
//         </select>
//     `;
//     // Mise à jour du contenu de l'élément avec l'id "NameHouse"
//     document.getElementById("NameHouse").innerHTML = content;
// }

// function searchHouseNameAndKey() {
//     nameMyHouse()
//     var NameHouse = document.getElementById("HouseName").value;
//     var MaisonsHotesTab = JSON.parse(localStorage.getItem('MaisonsHotes') || "[]");
//     var foundHouseId = {}; // Tableau pour stocker les maisons trouvées

//     for (let i = 0; i < MaisonsHotesTab.length; i++) {
//         if (MaisonsHotesTab[i].Mname === NameHouse) {
//             foundHouseId = MaisonsHotesTab[i]; // Ajouter la maison au tableau
//         }
//     }

//     return foundHouseId; // Retourner le tableau contenant la maison trouvée
// }

// function addRoom() {
//     var RoomTab = JSON.parse(localStorage.getItem('Room') || "[]");
//     var foundHouse = searchHouseNameAndKey();
//     var MaisonsHotesId = foundHouse.id;
//     var price = document.getElementById("PrixNuitRoom").value;
//     var capacite = document.getElementById("CapaciteRoom").value;
//     var category = document.getElementById("Category").value;
//     var description = document.getElementById("Description").value;

//     // Validation des champs
//     if (!price || !capacite || !category || !description) {
//         alert("Veuillez remplir tous les champs obligatoires.");
//         return;
//     }

//     // Validation du prix
//     var isPriceValid = pricVal(price, 0);
//     if (!isPriceValid) {
//         validUser(isPriceValid, "Price must be greater than 0", "priceError");
//         return;
//     }

//     // Vérification des images
//     var fileInput = document.getElementById("roomImages");
//     if (!fileInput || fileInput.files.length < 3) {
//         alert("Veuillez sélectionner au moins 3 images.");
//         return;
//     }

//     // Charger les données des chambres existantes


//     // Conversion des images en Base64 (sans Promise.all)
//     var imagesBase64 = [];
//     var fileCount = fileInput.files.length >= 3 ? 3 : fileInput.files.length; // Limiter à 3 fichiers
//     for (var i = 0; i < fileCount; i++) {
//         var file = fileInput.files[i];
//         if (file) {
//             var reader = new FileReader();
//             reader.onload = (function (index) {
//                 return function (e) {
//                     imagesBase64[index] = e.target.result;

//                     // Si toutes les images sont converties
//                     if (imagesBase64.length === fileCount && !imagesBase64.includes(undefined)) {
//                         // Création de l'objet Room
//                         var Room = {
//                             id: generateId(RoomTab),
//                             PrixNuit: price,
//                             RoomNumber: generateRoom(RoomTab),
//                             CapaciteRoom: capacite,
//                             Category: category,
//                             Description: description,
//                             RoomImages: imagesBase64, // Tableau contenant 3 images en Base64
//                             MaisonsHotesId: MaisonsHotesId
//                         };

//                         // Ajout de la nouvelle chambre dans le tableau et enregistrement dans localStorage
//                         RoomTab.push(Room);
//                         localStorage.setItem("Room", JSON.stringify(RoomTab));

//                         alert("Ajout de la chambre réussi !");
//                         location.replace("index.html");
//                     }
//                 };
//             });
//             reader.readAsDataURL(file);
//         } else {
//             alert("Erreur lors de la lecture du fichier.");
//             return;
//         }
//     }
// }

//  condition




// function addRoomHouse() {
//     var IdHouse= localStorage.getItem("HouseId");
//     var foundUsers = searchObjByIdMaisonAndKey(IdHouse, "MaisonsHotes");
//     var MaisonsHotesId =foundUsers.id;

//     // Récupérer les valeurs des champs du formulaire
//     var price = document.getElementById("PrixNuitRoom").value;
//     var capacite = document.getElementById("CapaciteRoom").value;
//     var category = document.getElementById("Category").value;
//     var description = document.getElementById("Description").value;

//     // Validation des champs
//     if (!price || !capacite || !category || !description) {
//         alert("Veuillez remplir tous les champs obligatoires.");
//         return;
//     }

//     // Validation du prix
//     var isPriceValid = pricVal(price, 0);
//     if (!isPriceValid) {
//         validUser(isPriceValid, "Price must be greater than 0", "priceError");
//         return;
//     }

//     // Vérification des images
//     var fileInput = document.getElementById("roomImages");
//     if (!fileInput || fileInput.files.length < 3) {
//         alert("Veuillez sélectionner au moins 3 images.");
//         return;
//     }

//     // Charger les données des chambres existantes
//     var RoomTab = JSON.parse(localStorage.getItem("Room") || "[]");

//     // Conversion des images en Base64
//     var imagesBase64 = [];
//     var fileCount = Math.min(fileInput.files.length, 3); // Limiter à 3 fichiers
//     var filesProcessed = 0;

//     // Fonction pour traiter une image
//     function processImage(file, index) {
//         var reader = new FileReader();
//         reader.onload = function (e) {
//             imagesBase64[index] = e.target.result;
//             filesProcessed++;

//             // Lorsque toutes les images sont traitées
//             if (filesProcessed === fileCount) {
//                 // Création de l'objet Room
//                 var Room = {
//                     id: generateId(RoomTab),
//                     PrixNuit: price,
//                     RoomNumber: generateRoom(RoomTab),
//                     CapaciteRoom: capacite,
//                     Category: category,
//                     Description: description,
//                     RoomImages: imagesBase64, // Tableau contenant les images en Base64
//                     MaisonsHotesId: MaisonsHotesId,
//                 };

//                 // Ajout de la nouvelle chambre dans le tableau et enregistrement dans localStorage
//                 RoomTab.push(Room);
//                 localStorage.setItem("Room", JSON.stringify(RoomTab));

//                 alert("Ajout de la chambre réussi !");
//                 location.replace("index.html");
//             }
//         };
//         reader.readAsDataURL(file);
//     }

//     // Traitement des fichiers
//     for (var i = 0; i < fileCount; i++) {
//         var file = fileInput.files[i];
//         if (file) {
//             processImage(file, i);
//         } else {
//             alert("Erreur lors de la lecture du fichier.");
//             return;
//         }
//     }
// }


function regesterIdHouseToRoom() {
    localStorage.setItem("HouseId", id);
    location.replace("addRoom.html")
}

// function generateRoom(T) {
//     var MaxRoom = 0;
//     if (T.length == 0) {
//         MaxRoom = 1;
//     } else {

//         RoomMax = T[0].id;
//         for (let i = 0; i < 5; i++) {
//             if (T[i].id > idMax) {
//                 RoomMax = (T[i].id);
//             }
//         }
//     }

//     return (RoomMax + 1);

// }
// function generateRoom(T) {
//     var RoomMax = 0;
//     if (T.length == 0) {
//         RoomMax = 0;
//     } else {
//         // Initialisation du MaxRoom en prenant la valeur du premier élément
//         RoomMax = T[0].id;

//         // Parcours de chaque maison et vérification du nombre de chambres
//         for (let i = 0; i < T.length; i++) {
//             // Vérifier que le nombre de chambres pour cette maison ne dépasse pas 5
//             if (T[i].rooms <= 5 && T[i].id > RoomMax) {
//                 RoomMax = T[i].id;
//             }
//         }
//     }

//     // Retourner la nouvelle chambre avec une condition que le nombre total ne dépasse pas 5
//     return RoomMax + 1 <= 5 ? RoomMax + 1 : "Limite de chambres atteinte";
// }


function displayMaison() {
    var MaisonsHotesTab = JSON.parse(localStorage.getItem("MaisonsHotes") || "[]");
    var content = "";
    for (let i = 0; i < MaisonsHotesTab.length; i++) {
        content = content +
            ` <div class="col-lg-4 col-md-6 align-self-center mb-30 properties-items col-md-6 adv">
          <div class="item">
            <a href="Room.html"><img src="assets/images/property-01.jpg" alt=""></a>
            <span class="category">${MaisonsHotesTab[i].Mname}</span>
            <h6>DT${MaisonsHotesTab[i].PrixNuit}</h6>
            <h4><a href="Room.html">${MaisonsHotesTab[i].Maddress}</a></h4>
            <ul>
              <li>Bedrooms: <span>${MaisonsHotesTab[i].StockRoom}</span></li>
              <li>Bathrooms: <span>${MaisonsHotesTab[i].StockRoom}</span></li>
              <li>Area: <span>545m2</span></li>
              <li>Floor: <span>3</span></li>
              <li>Parking: <span>6 spots</span></li>
            </ul>
            <div class="main-button">
              <a onclick="regesterIdHouse(${MaisonsHotesTab[i].id})">Schedule a visit</a>
            </div>
          </div>
        </div>
            `


    }
    document.getElementById("MaisonDiv").innerHTML = content;

}
function regesterIdHouse(id) {
    localStorage.setItem("MaisondispId", id);
    location.replace("Room.html");
}
function searchObjRoomAndKey(x, Key) {
    var T = JSON.parse(localStorage.getItem(Key) || "[]")
    var foundObj = [];
    for (let i = 0; i < T.length; i++) {
        if (T[i].MaisonsHotesId == x) {
            foundObj = T[i];
            break;
        }

    }
    return (foundObj);
}
function displayRoom() {
    var RoomTab = T = JSON.parse(localStorage.getItem('Room') || "[]");
    var MaisonsId = localStorage.getItem('MaisondispId');
    // var foundRoom=searchObjRoomAndKey(MaisonsId ,"Room");
    var content = "";
    for (let i = 0; i < RoomTab.length; i++) {
        if (RoomTab[i].MaisonsHotesId == MaisonsId) {

            content = content + `
        <div class="card" style="width: 18rem;">
         <img src="${RoomTab[i].RoomImages[0]}" class="card-img-top" alt="...">
     <div class="card-body">
    <h5 class="card-title">Room Number : ${RoomTab[i].RoomNumber}</h5>
       <h6>${RoomTab[i].PrixNuit} DT</h6>
    <p class="card-text">${RoomTab[i].Description}</p>
    <a href="#" class="btn btn-primary" onclick="goToDisplay(${RoomTab[i].id})">Display</a>
  </div>
</div>`
        }

    }
    document.getElementById("RoomDiv").innerHTML = content;
}


function goToDisplay(id) {
    localStorage.setItem("RoomId", id);
    location.replace("roomDetails.html")
}
function dispDetailsRoom() {
    var RoomTab = JSON.parse(localStorage.getItem('Room') || "[]");
    var RoomId = localStorage.getItem('RoomId');
    var foundRoom = {};
    for (let i = 0; i < RoomTab.length; i++) {
        if (RoomTab[i].id == RoomId) {
            foundRoom = RoomTab[i];
            content = ` <div class="col-lg-6 " id="RoomDiImages">
                    <div id="carouselExample" class="carousel slide">
                        <div class="carousel-inner image-pading">
                          <div class="carousel-item active">
                            <img src="${foundRoom.RoomImages[0]}" class="d-block w-100" alt="...">
                          </div>
                          <div class="carousel-item">
                            <img src="${foundRoom.RoomImages[1]}" class="d-block w-100" alt="...">
                          </div>
                          <div class="carousel-item">
                            <img src="${foundRoom.RoomImages[2]}" class="d-block w-100" alt="...">
                          </div>
                        </div>
                        <button class="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
                          <span class="carousel-control-prev-icon" aria-hidden="true"></span>
                          <span class="visually-hidden">Previous</span>
                        </button>
                        <button class="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
                          <span class="carousel-control-next-icon" aria-hidden="true"></span>
                          <span class="visually-hidden">Next</span>
                        </button>
                      </div>
                </div> 
               
                <div class="col-lg-5 offset-lg-1 ">
                    <div>
                        <!-- 2 eme methode -->
                        <div class="detail-frame ">
                            <div>
                                <div class="margen-pading ">
                                    <h5>Room Number: ${foundRoom.RoomNumber}</h5>
                                    <h5>Prix Nuit : ${foundRoom.PrixNuit}</h5>
                                    <h5>Category: ${foundRoom.Category}</h5>
                                    <!-- <h5><span id="RoomAvailability">Availability:</span></h5> -->
                                </div>
                                <div class="homereservation-container">
                                    <form class="homereservation-form">
                                        <div class="homereservation-section">
                                            <div class="homereservation-group">
                                                <label for="checkin">Check In Date</label>
                                                <input class="form-control input--style-3" type="date"
                                                    placeholder="Check In" id="orderCheckInDate" required>
                                            </div>
                                            <div class="homereservation-group">
                                                <label for="checkout">Check Out Date</label>
                                                <input class="form-control input--style-3" type="date"
                                                    placeholder="Check Out" id="orderCheckOutDate" required>
                                            </div>
                                            
                                        </div>
                                    </form>
                                </div>

                                <div class="d-grid gap-2 col-6 mx-auto ">
                                    <button class="btn-detail btn-primary-detail" type="button"
                                        onclick="addToCart()">Reservation</button>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>`}
    }
    document.getElementById("RoomDiImages").innerHTML = content;
}

function addToCart() {
    var connectedUser = localStorage.getItem('connectedUser'); // Check if user is connected
    if (!connectedUser) {
        alert("Vous devez vous connecter pour ajouter une réservation à votre panier.");
        location.replace("login.html"); // Redirect to login page if not connected
        return;
    }

    var RoomId = localStorage.getItem('RoomId');
    var CheckInDate = inputsValues("orderCheckInDate");
    var CheckOutDate = inputsValues("orderCheckOutDate");
    var ReservationTab = JSON.parse(localStorage.getItem('Reservation') || "[]");
    var foundRoom = founedR();
    var available = CheckAvailability();
    if (available = true) {
        var Reservation = {
            id: generateId(ReservationTab),
            orderUser: connectdUser,
            orderRoom: RoomId,
            PrixNuitReserve: foundRoom.PrixNuit,
            orderCheckInDate: CheckInDate,
            orderCheckOutDate: CheckOutDate
        };
        ReservationTab.push(Reservation);
        localStorage.setItem('Reservation', JSON.stringify(ReservationTab));

        // Afficher un message en fonction de la disponibilité

        alert("La chambre est disponible et votre réservation a été ajoutée.");
    }
    else {
        alert("La chambre n'est pas disponible pour ces dates, mais votre demande a été enregistrée.");
    }

    // Redirection vers le panier
    location.replace("basket.html");
}


function CheckAvailability() {
    var ReservationTab = JSON.parse(localStorage.getItem('Reservation') || "[]");
    var checkInMs = new Date(orderCheckInDate).getTime();
    var checkOutMs = new Date(orderCheckOutDate).getTime();
    var RoomId = localStorage.getItem('RoomId');
    var available = true;
    for (let i = 0; i < ReservationTab.length; i++) {
        if (ReservationTab[i].orderRoom == RoomId) {
            var reservedCheckIn = new Date(ReservationTab[i].orderCheckInDate).getTime();
            var reservedCheckOut = new Date(ReservationTab[i].orderCheckOutDate).getTime();
            if ((checkInMs >= reservedCheckIn && checkOutMs <= reservedCheckOut) ||

                (checkInMs <= reservedCheckIn && (checkOutMs <= reservedCheckOut && checkOutMs >= reservedCheckOut)) ||

                ((checkInMs <= reservedCheckIn && checkInMs >= reservedCheckIn) && checkOutMs >= reservedCheckOut)

            ) {
                available = false;
                document.getElementById("RoomAvailability").innerHTML = "Not available for our reservation.";
                document.getElementById("RoomAvailability").style.color = "red";
                break; // Stop checking once we know it's unavailable
            }
            else {
                document.getElementById("RoomAvailability").innerHTML = "Available for our reservation.";
                document.getElementById("RoomAvailability").style.color = "green";
            }
        }

    }
    return available;
}

function validat(id) {
    var users = JSON.parse(localStorage.getItem("users") || "[]");
    for (let i = 0; i < users.length; i++) {
        if (users[i].id == id) {
            users[i].Status = "validated";
            break;
        }

    }
    localStorage.setItem('users', JSON.stringify(users));
    location.reload();
}

function founedR() {
    var RoomTab = JSON.parse(localStorage.getItem('Room') || "[]");
    var RoomId = localStorage.getItem('RoomId');
    var foundRoom = {};
    for (let i = 0; i < RoomTab.length; i++) {
        if (RoomId == RoomTab[i].id) {
            foundRoom = RoomTab[i];
            break;
        }
    }
    return foundRoom;
}
function founedH() {

    var MaisonsHotesTab = JSON.parse(localStorage.getItem('MaisonsHotes') || "[]");
    var MaisonsId = localStorage.getItem('MaisondispId');
    var foundHouse = {};
    for (let i = 0; i < MaisonsHotesTab.length; i++) {
        if (MaisonsHotesTab[i].id == MaisonsId) {
            foundHouse = MaisonsHotesTab[i];
            break;
        }
    }
    return foundHouse;
}


function displayMyReservation() {
    var ReservationTab = JSON.parse(localStorage.getItem('Reservation') || "[]");
    var connectdUser = localStorage.getItem('connectdUser');
    var foundRoom = founedR();
    var foundHouse = founedH();
    var content = "";
    var s = 0;
    for (let i = 0; i < ReservationTab.length; i++) {
        if (ReservationTab[i].orderUser == connectdUser) {
            var TotalPrice = (foundRoom.PrixNuit) * (calculateDaysBetweenDates(ReservationTab[i].orderCheckInDate, ReservationTab[i].orderCheckOutDate));
            s = s + TotalPrice;
            content = content +
                `
             <tr>
                                <td  >
                                           <span>${foundHouse.Mname}</span>
                                       
                                 </td>
                                  <td >
                                           <span>${foundRoom.CapaciteRoom}</span>
                                 </td>
                                  <td  class="text-center" >
                                           <span>${foundRoom.RoomNumber}</span>
                                 </td>
                                  
                                  <td class="text-center">
                                   <span>${(calculateDaysBetweenDates(ReservationTab[i].orderCheckInDate, ReservationTab[i].orderCheckOutDate))}</span>
                                       </td>
                                 <td class="text-center">
                                           <span>${TotalPrice}</span>
                                 </td>
                                 <td>
                                     <div class="media">
                                         <div class="d-flex">
                                          <button type="button" class="btn btn-danger" onclick="deletReservation(${i})">Delete</button>
                                          <button type="button" class="btn btn-success"  onclick=" confirmReservation(${ReservationTab[i].id})"">Confirme</button>
                                           </div>
                                     </div>
                                 </td>
                               </tr>`
        }

    }
    content = content + `
    <tr>
        <td colspan="4" class="text-right"><strong>Total Sum:</strong></td>
        <td class="text-center"><strong> ${s}</strong></td>
    </tr>`;
    document.getElementById("displayMyReservation").innerHTML = content;
}

function calculateDaysBetweenDates(startDate, endDate) {
    var start = new Date(startDate);
    var end = new Date(endDate);
    if (isNaN(start) || isNaN(end)) {
        throw new Error("Invalid date(s) provided.");
    }

    var diffInMilliseconds = end.getTime() - start.getTime();

    var diffInDays = diffInMilliseconds / (1000 * 60 * 60 * 24);

    return Math.ceil(diffInDays);
}
function deletReservation(pos) {
    var ReservationTab = JSON.parse(localStorage.getItem('Reservation') || "[]");
    ReservationTab.splice(pos, 1);
    localStorage.setItem('Reservation', JSON.stringify(ReservationTab));
    location.reload();
}
function confirmReservation(id) {

    localStorage.setItem("RefiranceReservation", id);
    location.replace("paiment.html")
}
function rtourIndex() {
    location.replace("index.html")
}
function paiment() {

    // Récupération des champs
    var cardNumber = document.getElementById("card-number").value.trim();
    var expiryDate = document.getElementById("expiry-date").value.trim();
    var cvv = document.getElementById("cvv").value.trim();
    var name = document.getElementById("name").value.trim();

    // Validation des champs
    if (cardNumber === "" || expiryDate === "" || cvv === "" || name === "") {
        alert("Veuillez remplir tous les champs.");
        return;
    }
    if (cardNumber.length < 16 || cardNumber.length > 16) {
        alert("Le numéro de carte est invalide. Il doit contenir 16 chiffres.");
        return;
    }
    // Validation du CVV (3 chiffres)
    if (cvv.length < 3 || cvv.length > 3) {
        alert("Le CVV est invalide. Il doit contenir 3 chiffres.");
        return;
    }
    // Validation du nom (il peut être plus flexible, mais ici on vérifie qu'il n'est pas vide)
    if (name === "") {
        alert("Le nom est requis.");
        return;
    }

    // Simulation d'un paiement
    alert("Paiement réussi ! Merci pour votre achat.");
    location.replace("recuPaiment.html");
}

function recuPaiment() {
    var ReservationTab = JSON.parse(localStorage.getItem('Reservation') || "[]");
    var RefiranceReservation = localStorage.getItem('RefiranceReservation');
    var foundRoom = founedR();
    var connectdUser = localStorage.getItem("connectdUser");
    var foundUsers = searchObjByIdAndKey(connectdUser, "users");
    var foundObj = {};
    for (let i = 0; i < ReservationTab.length; i++) {
        if (ReservationTab[i].id == RefiranceReservation) {
            foundObj = ReservationTab[i];
            break;
        }
    }
    var TotalPrice = (foundRoom.PrixNuit) * (calculateDaysBetweenDates(foundObj.orderCheckInDate, foundObj.orderCheckOutDate));

    document.getElementById("RefiranceReservationUserName").innerHTML = foundUsers.FN;
    document.getElementById("RefiranceReservationUser").innerHTML = TotalPrice;
}

function displayAdminUsers() {
    var users = JSON.parse(localStorage.getItem("users") || "[]");
    var content = "";
    for (let i = 0; i < users.length; i++) {
        if (users[i].Role == "Client") {
            content = content +
                `  <tr>
                              <td>
                                  <div class="media">
                                      <div class="d-flex">
                                        <span >${users[i].id}</span>
                                      </div>
                                  </div>
                              </td>
                      
                              <td>
                                  <div class="media">
                                      <div class="d-flex">
                                        <span>${users[i].FN}</span>
                                      </div>
                                  </div>
                              </td>
                              
                                <td>
                                  <div class="media">
                                      <div class="d-flex">
                                        <span>${users[i].Mail}</span>
                                      </div>
                                  </div>
                              </td>
                               <td>
                                  <div class="media">
                                      <div class="d-flex">
                                        <span>${users[i].Tel}</span>
                                      </div>
                                  </div>
                              </td>
                              <td>
                                  <div class="media">
                                      <div class="d-flex">
                                        <span>${users[i].Role}</span>
                                      </div>
                                  </div>
                              </td>
                               <td>
                                  <div class="media">
                                      <div class="d-flex">
                                        <span>__</span>
                                      </div>
                                  </div>
                              </td>
                              <td >
                        <div class="btn-group-owner" role="group">
                            <button type="button" class="btn-owner btn-warning-owner" onclick="editUser(${users[i].id})">Edit</button>
                            <button type="button" class="btn-owner btn-danger-owner" onclick="deletUser(${users[i].id})">Delete</button>
                        </div>
                              </td>
                            </tr> `
        } else if (users[i].Role == "Owner") {
            if (users[i].Status == "not validated") {
                content = content +
                    `  <tr>
                              <td>
                                  <div class="media">
                                      <div class="d-flex">
                                        <span >${users[i].id}</span>
                                      </div>
                                  </div>
                              </td>
                      
                              <td>
                                  <div class="media">
                                      <div class="d-flex">
                                        <span>${users[i].FN}</span>
                                      </div>
                                  </div>
                              </td>
                              
                                <td>
                                  <div class="media">
                                      <div class="d-flex">
                                        <span>${users[i].Mail}</span>
                                      </div>
                                  </div>
                              </td>
                               <td>
                                  <div class="media">
                                      <div class="d-flex">
                                        <span>${users[i].Tel}</span>
                                      </div>
                                  </div>
                              </td>
                              <td>
                                  <div class="media">
                                      <div class="d-flex">
                                        <span>${users[i].Role}</span>
                                      </div>
                                  </div>
                              </td>
                              <td>
                                  <div class="media">
                                      <div class="d-flex">
                                        <span>${users[i].Status}</span>
                                      </div>
                                  </div>
                              </td>
                              <td>
                        <div class="btn-group-owner" role="group">
                            <button type="button" class="btn-owner btn-warning-owner" onclick="editUser(${users[i].id})">Edit</button>
                            <button type="button" class="btn-owner btn-danger-owner" onclick="delet(${users[i].id})">Delete</button>
                            <button type="button" class="btn-owner btn-success-owner" onclick="validat(${users[i].id})">Validat</button>
                        </div>
                              </td>
                            </tr> `
            }

            else {
                content = content +
                    `  <tr>
                            <td>
                                <div class="media">
                                    <div class="d-flex">
                                      <span >${users[i].id}</span>
                                    </div>
                                </div>
                            </td>
                    
                            <td>
                                <div class="media">
                                    <div class="d-flex">
                                      <span>${users[i].FN}</span>
                                    </div>
                                </div>
                            </td>
                            
                              <td>
                                <div class="media">
                                    <div class="d-flex">
                                      <span>${users[i].Mail}</span>
                                    </div>
                                </div>
                            </td>
                             <td>
                                <div class="media">
                                    <div class="d-flex">
                                      <span>${users[i].Tel}</span>
                                    </div>
                                </div>
                            </td>
                            <td>
                                <div class="media">
                                    <div class="d-flex">
                                      <span>${users[i].Role}</span>
                                    </div>
                                </div>
                            </td>
                            <td>
                                <div class="media">
                                    <div class="d-flex">
                                      <span>${users[i].Status}</span>
                                    </div>
                                </div>
                            </td>
                            <td>
                        <div class="btn-group-owner" role="group">
                            <button type="button" class="btn-owner btn-warning-owner" onclick="editUser(${users[i].id})">Edit</button>
                            <button type="button" class="btn-owner btn-danger-owner" onclick="deletUser(${users[i].id})">Delete</button>
                        </div>
                            </td>
                          </tr> `;
            }
        }
        else {
            content = content + ``;
        }

    }

    document.getElementById("AdminUsers").innerHTML = content;


}

function deletUser(id) {
    var usersTab=JSON.parse(localStorage.getItem('users') || "[]");;
    let ReservationTab= JSON.parse(localStorage.getItem('Reservation') || "[]");
if (users.Role=="Client") {
    for (let i = (ReservationTab.length- 1); i >= 0; i--) {
        if (ReservationTab[i].orderUser== id) {
            ReservationTab.splice(i, 1);

        }

    }
    var pos;
    for (let i = 0; i < usersTab.length; i++) {
        if (usersTab[i].id == id) {
            pos = i;
            break;
        }

    }
    usersTab.splice(pos, 1);
    localStorage.setItem('users', JSON.stringify(usersTab));
} else {
  HotesId=searchObjByIdAndKey(id,'MaisonsHotes');
    idmaison=HotesId.id;
    var RoomTab = JSON.parse(localStorage.getItem('Room') || "[]");
    for (let i = (RoomTab.length - 1); i >= 0; i--) {
        if (RoomTab[i].MaisonsHotesId == idmaison) {
            RoomTab.splice(i, 1);

        }

    }
    localStorage.setItem('Room', JSON.stringify(RoomTab));
    var MaisonsHotesTab = JSON.parse(localStorage.getItem('MaisonsHotes') || "[]");
    var pos;
    for (let i = 0; i < MaisonsHotesTab.length; i++) {
        if (MaisonsHotesTab[i].id == id) {
            pos = i;
            break;
        }

    }
    MaisonsHotesTab.splice(pos, 1);
    localStorage.setItem('MaisonsHotes', JSON.stringify(MaisonsHotesTab));
    location.reload();  
}
}

function editUser(id) {
    var users = searchObjByIdAndKey(id, 'users');
    var content = `
        <div class="login_form_inner">
          <div class="row login_form">
            <div class="col-md-12 form-group">
              <input type="email" class="form-control" id="newMail" value="${users.Mail}">
            </div>
            <div class="col-md-12 form-group">
              <input type="number" class="form-control" id="newTel" value="${users.Tel}">
            </div>
            <div class="col-md-12 form-group">
              <button type="submit" value="submit" class="primary-btn" onclick="enregisterEditUser(${id})">Confirm Edit</button>
              <span id=""></span>
            </div>
          </div>
        </div>`;
    document.getElementById("editUsers").innerHTML = content;
}

function enregisterEditUser(id) {
    var users = JSON.parse(localStorage.getItem('users') || "[]");
    var newMail = document.getElementById('newMail').value;
    var newTel = document.getElementById('newTel').value;

    for (let i = 0; i < users.length; i++) {
        if (id == users[i].id) {
            users[i].Mail = newMail;
            users[i].Tel = newTel;
            break;
        }
    }

    localStorage.setItem('users', JSON.stringify(users));
    location.reload();
}

function displayAdminMaison() {
    var MaisonsHotesTab = JSON.parse(localStorage.getItem('MaisonsHotes') || "[]");
    var content = "";
    for (let i = 0; i < MaisonsHotesTab.length; i++) {

        content = content +
            `  <tr>
                                  <td>
                                      <div class="media">
                                          <div class="d-flex">
                                            <span >${MaisonsHotesTab[i].id}</span>
                                          </div>
                                      </div>
                                  </td>
                            <td>
                                      <div class="media">
                                          <div class="d-flex">
                                            <span>${MaisonsHotesTab[i].OwnerId}</span>
                                          </div>
                                      </div>
                                  </td>
                                  <td>
                                      <div class="media">
                                          <div class="d-flex">
                                            <span>${MaisonsHotesTab[i].Mname}</span>
                                          </div>
                                      </div>
                                  </td>
                                 
                                    <td>
                                      <div class="media">
                                          <div class="d-flex">
                                            <span>${MaisonsHotesTab[i].Category}</span>
                                          </div>
                                      </div>
                                  </td>
                                   <td>
                                      <div class="media">
                                          <div class="d-flex">
                                            <span>${MaisonsHotesTab[i].StockRoom}</span>
                                           
                                          </div>
                                      </div>
                                  </td>
                                    <td>
                                      <div class="media">
                                          <div class="d-flex">
                                            <span>${MaisonsHotesTab[i].Maddress}</span>
                                          </div>
                                      </div>
                                  </td>
                                   <td>
                                      <div class="media">
                                          <div class="d-flex">
                                            <span>${MaisonsHotesTab[i].PrixNuit}</span>
                                          </div>
                                      </div>
                                  </td>
                              
                                
                                  <td>
                        <div class="btn-group-owner" role="group">
                            <button type="button" class="btn-owner btn-warning-owner" onclick="editAdminMaison(${MaisonsHotesTab[i].id})">Edit</button>
                            <button type="button" class="btn-owner btn-danger-owner" onclick="deletAdminMaison(${MaisonsHotesTab[i].id})">Delete</button>
                        </div>
                                  </td>
                                  
                                </tr> `
    }

    document.getElementById("AdminMaison").innerHTML = content;

}

function deletAdminMaison(id) {
    var RoomTab = JSON.parse(localStorage.getItem('Room') || "[]");
    for (let i = (RoomTab.length - 1); i >= 0; i--) {
        if (RoomTab[i].MaisonsHotesId == id) {
            RoomTab.splice(i, 1);

        }

    }
    localStorage.setItem('Room', JSON.stringify(RoomTab));
    var MaisonsHotesTab = JSON.parse(localStorage.getItem('MaisonsHotes') || "[]");
    var pos;
    for (let i = 0; i < MaisonsHotesTab.length; i++) {
        if (MaisonsHotesTab[i].id == id) {
            pos = i;
            break;
        }

    }
    MaisonsHotesTab.splice(pos, 1);
    localStorage.setItem('MaisonsHotes', JSON.stringify(MaisonsHotesTab));
    location.reload();
}


function editAdminMaison(id) {
    var MaisonsHotes = searchObjByIdAndKey(id, 'MaisonsHotes')

    var content = `  
      <div class="login_form_inner">
                          <div class="row login_form" >
                          
                              <div class="col-md-12 form-group">
                                  <input type="number" class="form-control" id='newPrice' value='${MaisonsHotes.PrixNuit}'
                              >
  
                              </div>
                              <div class="col-md-12 form-group">
                                  <input type="number" class="form-control" id='newStock' value='${MaisonsHotes.StockRoom}'
                                  >
                          </div>
                              <div class="col-md-12 form-group">
                                  <button type="submit" value="submit" class="primary-btn" onclick="enregisterEditMaison(${id})">Confirm Edit</button>
                                  <span id=""></span>
                              </div>
                      </div>`
    document.getElementById("editAdminMaison").innerHTML = content;
}
function enregisterEditMaison(id) {
    var MaisonsHotesTab = JSON.parse(localStorage.getItem('MaisonsHotes') || "[]");
    var newPrice = document.getElementById('newPrice').value;
    var newStock = document.getElementById('newStock').value;

    for (let i = 0; i < MaisonsHotesTab.length; i++) {
        if (id == MaisonsHotesTab[i].id) {
            MaisonsHotesTab[i].PrixNuit = newPrice;
            MaisonsHotesTab[i].StockRoom = newStock;
            break;
        }
    }
    localStorage.setItem('MaisonsHotes', JSON.stringify(MaisonsHotesTab));
    location.reload();
}

function editAdminRoom(id) {
    var Room = searchObjByIdAndKey(id, 'Room')

    var content = `  
      <div class="login_form_inner">
                          <div class="row login_form" >
                          
                              <div class="col-md-12 form-group">
                                  <input type="number" class="form-control" id='newPrice' value='${Room.PrixNuit}'
                              >
  
                              </div>
                              <div class="col-md-12 form-group">
                                    <select class="form-select" id='newStock' aria-label="Capacité">
                                    <option selected disabled="disabled">Capacité</option>
                                    <option value="1 à 2 personnes ${Room.CapaciteRoom}">1 à 2 personnes
                                    </option>
                                    <option value="2 à 3 personnes ${Room.CapaciteRoom}">2 à 3 personnes</option>
                                    <option value="2 à 4 personnes ${Room.CapaciteRoom}"> 2 à 4 personnes</option>
                                    <option value="2 personnes ${Room.CapaciteRoom}"> 2 personnes</option>
                                    <option value=" 3 à 5 personnes ${Room.CapaciteRoom}"> 3 à 5 personnes</option>
                                </select>
                          </div>
                              <div class="col-md-12 form-group">
                                  <button type="submit" value="submit" class="primary-btn" onclick="enregisterEditRoom(${id})">Confirm Edit</button>
                                  <span id=""></span>
                              </div>
                      </div>`
    document.getElementById("editAdminRoom").innerHTML = content;
}

function enregisterEditRoom(id) {
    var RoomTab = JSON.parse(localStorage.getItem('Room') || "[]");
    var newPrice = document.getElementById('newPrice').value;
    var newStock = document.getElementById('newStock').value;

    for (let i = 0; i < RoomTab.length; i++) {
        if (id == RoomTab[i].id) {
            RoomTab[i].PrixNuit = newPrice;
            RoomTab[i].CapaciteRoom = newStock;
            break;
        }
    }
    localStorage.setItem('Room', JSON.stringify(RoomTab));
    location.reload();
}
function displayAdminRoom() {
    var RoomTab = JSON.parse(localStorage.getItem('Room') || "[]");
    var content = "";
    for (let i = 0; i < RoomTab.length; i++) {
        content = content +
            `  <tr>
                                  <td>
                                      <div class="media">
                                          <div class="d-flex">
                                            <span >${RoomTab[i].id}</span>
                                          </div>
                                      </div>
                                  </td>
                            <td>
                                      <div class="media">
                                          <div class="d-flex">
                                            <span>${RoomTab[i].MaisonsHotesId}</span>
                                          </div>
                                      </div>
                                  </td>
                                  <td>
                                      <div class="media">
                                          <div class="d-flex">
                                            <span>${RoomTab[i].RoomNumber}</span>
                                          </div>
                                      </div>
                                  </td>
                                   <td>
                                      <div class="media">
                                          <div class="d-flex">
                                            <span>${RoomTab[i].PrixNuit}</span>
                                           
                                          </div>
                                      </div>
                                  </td>
                                    <td>
                                      <div class="media">
                                          <div class="d-flex">
                                            <span>${RoomTab[i].CapaciteRoom}</span>
                                          </div>
                                      </div>
                                  </td>
                                   <td>
                                      <div class="media">
                                          <div class="d-flex">
                                            <span>${RoomTab[i].Category}</span>
                                           
                                          </div>
                                      </div>
                                  </td>
                                  <td>
                        <div class="btn-group-owner" role="group">
                            <button type="button" class="btn-owner btn-warning-owner" onclick="editAdminRoom(${RoomTab[i].id})">Edit</button>
                            <button type="button" class="btn-owner btn-danger-owner" onclick="deletAdminRoom(${RoomTab[i].id})">Delete</button>
                        </div>
                                  </td>
                                </tr> `
    }

    document.getElementById("AdminRoom").innerHTML = content;

}

function deletAdminRoom(id) {
    var RoomTab = JSON.parse(localStorage.getItem('Room') || "[]");
    var pos;
    for (let i = 0; i < RoomTab.length; i++) {
        if (RoomTab[i].id == id) {
            pos = i;
            break;
        }

    }
    RoomTab.splice(pos, 1);
    localStorage.setItem('Room', JSON.stringify(RoomTab));
    location.reload();
}


function displayAdminReservation() {
    var ReservationTab = JSON.parse(localStorage.getItem('Reservation') || "[]");
    var content = "";
    for (let i = 0; i < ReservationTab.length; i++) {
        var TotalPrice = (ReservationTab[i].PrixNuitReserve) * (calculateDaysBetweenDates(ReservationTab[i].orderCheckInDate, ReservationTab[i].orderCheckOutDate));
        content = content +
            `  <tr>
                                  <td>
                                      <div class="media">
                                          <div class="d-flex">
                                            <span >${ReservationTab[i].id}</span>
                                          </div>
                                      </div>
                                  </td>
                            <td>
                                      <div class="media">
                                          <div class="d-flex">
                                            <span>${ReservationTab[i].orderUser}</span>
                                          </div>
                                      </div>
                                  </td>
                                  <td>
                                      <div class="media">
                                          <div class="d-flex">
                                            <span>${ReservationTab[i].orderRoom}</span>
                                          </div>
                                      </div>
                                  </td>
                                 
                                    <td>
                                      <div class="media">
                                          <div class="d-flex">
                                            <span>${ReservationTab[i].orderCheckInDate}</span>
                                          </div>
                                      </div>
                                  </td>
                                   <td>
                                      <div class="media">
                                          <div class="d-flex">
                                            <span>${ReservationTab[i].orderCheckOutDate}</span>
                                           
                                          </div>
                                      </div>
                                  </td>
                                    <td>
                                      <div class="media">
                                          <div class="d-flex">
                                            <span>${calculateDaysBetweenDates(ReservationTab[i].orderCheckInDate, ReservationTab[i].orderCheckOutDate)}</span>
                                          </div>
                                      </div>
                                  </td>
                               <td>
                                      <div class="media">
                                          <div class="d-flex">
                                            <span>${TotalPrice}</span>
                                           
                                          </div>
                                      </div>
                                  </td>
                                
                                  <td>

                                       <div class="btn-group-owner" role="group">
                            <button type="button" class="btn-owner btn-warning-owner" onclick="editAdminReservation(${ReservationTab[i].id})">Edit</button>
                            <button type="button" class="btn-owner btn-danger-owner" onclick="deletAdminReservation(${ReservationTab[i].id})">Delete</button>
                        </div>
                                      
                                  </td>
                                </tr> `
    }

    document.getElementById("AdminReservation").innerHTML = content;

}

function editAdminReservation(id) {
    var ReservationTab = searchObjByIdAndKey(id, 'Reservation')
    var content = `  
      <div class="login_form_inner">
                          <div class="row login_form" >
                          
                              <div class="col-md-12 form-group">
                                  <input type="number" class="form-control" id='newCheckIn' value='${ReservationTab.orderCheckInDate}'
                              >
                              </div>
                              <div class="col-md-12 form-group">
                                  <input type="number" class="form-control" id='newCheckOut' value='${ReservationTab.orderCheckOutDate}'
                                  >
                          </div>
                              <div class="col-md-12 form-group">
                                  <button type="submit" value="submit" class="primary-btn" onclick="enregisterEditReservation(${id})">Confirm Edit</button>
                                  <span id=""></span>
                              </div>
                      </div>`
    document.getElementById("editAdminReservation").innerHTML = content;
}
function enregisterEditReservation(id) {
    var ReservationTab = JSON.parse(localStorage.getItem('Reservation') || "[]");
    var newCheckIn = document.getElementById('newCheckIn').value;
    var newCheckOut = document.getElementById('newCheckOut').value;

    for (let i = 0; i < ReservationTab.length; i++) {
        if (id == ReservationTab[i].id) {
            ReservationTab[i].orderCheckInDate = newCheckIn;
            ReservationTab[i].orderCheckOutDate = newCheckOut;
            break;
        }
    }
    localStorage.setItem('Reservation', JSON.stringify(ReservationTab));
    location.reload();
}

function deletAdminReservation(id) {
    var ReservationTab = JSON.parse(localStorage.getItem('Reservation') || "[]");
    var pos;
    for (let i = 0; i < ReservationTab.length; i++) {
        if (ReservationTab[i].id == id) {
            pos = i;
            break;
        }

    }
    ReservationTab.splice(pos, 1);
    localStorage.setItem('Reservation', JSON.stringify(ReservationTab));
    location.reload();
}

function deletOwnerMaison(id) {
    // Retrieve the 'Room' data from localStorage
    var RoomTab = JSON.parse(localStorage.getItem('Room') || "[]");

    // Remove all rooms related to the house with the given id
    for (let i = (RoomTab.length - 1); i >= 0; i--) {
        if (RoomTab[i].MaisonsHotesId == id) {
            RoomTab.splice(i, 1);
        }
    }

    // Update 'Room' data in localStorage
    localStorage.setItem('Room', JSON.stringify(RoomTab));

    // Retrieve the 'MaisonsHotes' data from localStorage
    var MaisonsHotesTab = JSON.parse(localStorage.getItem('MaisonsHotes') || "[]");
    var pos;

    // Find and remove the house with the given id
    for (let i = 0; i < MaisonsHotesTab.length; i++) {
        if (MaisonsHotesTab[i].id == id) {
            pos = i;
            break;
        }
    }

    if (pos !== undefined) {
        MaisonsHotesTab.splice(pos, 1);

        // Update 'MaisonsHotes' data in localStorage
        localStorage.setItem('MaisonsHotes', JSON.stringify(MaisonsHotesTab));

        // Reload the page to update the display
        location.reload();
    }
}

function editOwnerMaison(id) {
    var MaisonsHotes = searchObjByIdAndKey(id, 'MaisonsHotes')

    var content = `  
      <div class="login_form_inner">
                          <div class="row login_form" >
                          
                              <div class="col-md-12 form-group">
                                  <input type="number" class="form-control" id='newPrice' value='${MaisonsHotes.PrixNuit}'
                              >
  
                              </div>
                              <div class="col-md-12 form-group">
                                  <input type="number" class="form-control" id='newStock' value='${MaisonsHotes.StockRoom}'
                                  >
                          </div>
                              <div class="col-md-12 form-group">
                                  <button type="submit" value="submit" class="primary-btn" onclick="enregisterEditOwnerMaison(${id})">Confirm Edit</button>
                                  <span id=""></span>
                              </div>
                      </div>`
    document.getElementById("editOnerMaison").innerHTML = content;
}
function enregisterEditOwnerMaison(id) {
    var MaisonsHotesTab = JSON.parse(localStorage.getItem('MaisonsHotes') || "[]");
    var newPrice = document.getElementById('newPrice').value;
    var newStock = document.getElementById('newStock').value;

    // Validation des entrées
    if (isNaN(newPrice) || newPrice <= 0) {
        alert("Please enter a valid price.");
        return;
    }

    if (isNaN(newStock) || newStock <= 0) {
        alert("Please enter a valid stock quantity.");
        return;
    }

    if (newStock > 5) {
        alert("Stock must be 5 or less.");
        return;
    }

    for (let i = 0; i < MaisonsHotesTab.length; i++) {
        if (id == MaisonsHotesTab[i].id || newStock <= 5) {
            MaisonsHotesTab[i].PrixNuit = newPrice;
            MaisonsHotesTab[i].StockRoom = newStock;
            break;
        }
    }
    localStorage.setItem('MaisonsHotes', JSON.stringify(MaisonsHotesTab));
    location.reload();
}


// Owner
function displayOwnerMaison() {
    var connectdUser = localStorage.getItem("connectdUser");
    var MaisonsHotesTab = JSON.parse(localStorage.getItem('MaisonsHotes') || "[]");
    var content = "";
    for (let i = 0; i < MaisonsHotesTab.length; i++) {
        if (MaisonsHotesTab[i].OwnerId == connectdUser) {
            content = content +
                `  <tr>
                              <td>
                                  <div class="media">
                                      <div class="d-flex">
                                        <span >${MaisonsHotesTab[i].id}</span>
                                      </div>
                                  </div>
                              </td>
                        <td>
                                  <div class="media">
                                      <div class="d-flex">
                                        <span>${MaisonsHotesTab[i].OwnerId}</span>
                                      </div>
                                  </div>
                              </td>
                              <td>
                                  <div class="media">
                                      <div class="d-flex">
                                        <span>${MaisonsHotesTab[i].Mname}</span>
                                      </div>
                                  </div>
                              </td>
                             
                                <td>
                                  <div class="media">
                                      <div class="d-flex">
                                        <span>${MaisonsHotesTab[i].Category}</span>
                                      </div>
                                  </div>
                              </td>
                               <td>
                                  <div class="media">
                                      <div class="d-flex">
                                        <span>${MaisonsHotesTab[i].StockRoom}</span>
                                       
                                      </div>
                                  </div>
                              </td>
                                <td>
                                  <div class="media">
                                      <div class="d-flex">
                                        <span>${MaisonsHotesTab[i].Maddress}</span>
                                      </div>
                                  </div>
                              </td>
                               <td>
                                  <div class="media">
                                      <div class="d-flex">
                                        <span>${MaisonsHotesTab[i].PrixNuit}</span>
                                      </div>
                                  </div>
                              </td>
                          
                              <td>
                        <div class="btn-group-owner" role="group">
                            <button type="button" class="btn-owner btn-warning-owner" onclick="editOwnerMaison(${MaisonsHotesTab[i].id})">Edit</button>
                            <button type="button" class="btn-owner btn-danger-owner" onclick="deletOwnerMaison(${MaisonsHotesTab[i].id})">Delete</button>
                            <button type="button" class="btn-owner btn-success-owner" onclick="goToAddRoom(${MaisonsHotesTab[i].id})">Add Room</button>
                        </div>
                    </td>
                            </tr> `
        }
    }


    document.getElementById("OwnerMaison").innerHTML = content;
}

function buttonAdd() {
    location.replace("addMaisonsHôtes.html");
}
function AddAdminRoom() {
    location.replace("addRoom.html");
}
function searchMyReservation() {
    var ReservationTab = JSON.parse(localStorage.getItem('Reservation') || "[]");
    var MyRoom = searchRoomIdHouse();
    var myReservation = [];
    for (let i = 0; i < MyRoom.length; i++) {
        for (let j = 0; j < ReservationTab.length; j++) {
            if (MyRoom[i].id == ReservationTab[j].orderRoom) {
                myReservation.push(ReservationTab[j]);
            }
        }
    }
    return myReservation;
}

function displayOwnerReservation() {
    var MyReservation = searchMyReservation()
    var content = "";
    for (let i = 0; i < MyReservation.length; i++) {
        var TotalPrice = (MyReservation[i].PrixNuitReserve) * (calculateDaysBetweenDates(MyReservation[i].orderCheckInDate, MyReservation[i].orderCheckOutDate));
        content = content +
            `  <tr>
                                  <td>
                                      <div class="media">
                                          <div class="d-flex">
                                            <span >${MyReservation[i].id}</span>
                                          </div>
                                      </div>
                                  </td>
                            <td>
                                      <div class="media">
                                          <div class="d-flex">
                                            <span>${MyReservation[i].orderUser}</span>
                                          </div>
                                      </div>
                                  </td>
                                  <td>
                                      <div class="media">
                                          <div class="d-flex">
                                            <span>${MyReservation[i].orderRoom}</span>
                                          </div>
                                      </div>
                                  </td>
                                 
                                    <td>
                                      <div class="media">
                                          <div class="d-flex">
                                            <span>${MyReservation[i].orderCheckInDate}</span>
                                          </div>
                                      </div>
                                  </td>
                                   <td>
                                      <div class="media">
                                          <div class="d-flex">
                                            <span>${MyReservation[i].orderCheckOutDate}</span>
                                           
                                          </div>
                                      </div>
                                  </td>
                                    <td>
                                      <div class="media">
                                          <div class="d-flex">
                                            <span>${calculateDaysBetweenDates(MyReservation[i].orderCheckInDate, MyReservation[i].orderCheckOutDate)}</span>
                                          </div>
                                      </div>
                                  </td>
                                   <td>
                                      <div class="media">
                                          <div class="d-flex">
                                            <span>${TotalPrice}</span>
                                          </div>
                                      </div>
                                  </td>
                              
                                
                                  <td>
                                      <div class="media">
                                          <div class="d-flex">
                                         <button type="button" class="btn btn-warning"  onclick="editOwnerReservation(${MyReservation[i].id})">Edit</button>
                                           </div>
                                         <div class="d-flex">
                                          <button type="button" class="btn btn-danger"   onclick="deletOwnerReservation(${MyReservation[i].id})">Delete</button>
                                           </div>
                                      </div>
                                  </td>
                                </tr> `
    }

    document.getElementById("OwnerReservation").innerHTML = content;

}
function editOwnerReservation(id) {
    var ReservationTab = searchObjByIdAndKey(id, 'Reservation')
    var content = `  
      <div class="login_form_inner">
                          <div class="row login_form" >
                          
                              <div class="col-md-12 form-group">
                                  <input type="number" class="form-control" id='newCheckIn' value='${ReservationTab.orderCheckInDate}'
                              >
                              </div>
                              <div class="col-md-12 form-group">
                                  <input type="number" class="form-control" id='newCheckOut' value='${ReservationTab.orderCheckOutDate}'
                                  >
                          </div>
                              <div class="col-md-12 form-group">
                                  <button type="submit" value="submit" class="primary-btn" onclick="enregistereditOwnerReservation(${id})">Confirm Edit</button>
                                  <span id=""></span>
                              </div>
                      </div>`
    document.getElementById("editOwnerReservation").innerHTML = content;
}
function enregistereditOwnerReservation(id) {
    var ReservationTab = JSON.parse(localStorage.getItem('Reservation') || "[]");
    var newCheckIn = document.getElementById('newCheckIn').value;
    var newCheckOut = document.getElementById('newCheckOut').value;

    for (let i = 0; i < ReservationTab.length; i++) {
        if (id == ReservationTab[i].id) {
            ReservationTab[i].orderCheckInDate = newCheckIn;
            ReservationTab[i].orderCheckOutDate = newCheckOut;
            break;
        }
    }
    localStorage.setItem('Reservation', JSON.stringify(ReservationTab));
    location.reload();
}

function deletOwnerReservation(id) {
    var ReservationTab = JSON.parse(localStorage.getItem('Reservation') || "[]");
    var pos;
    for (let i = 0; i < ReservationTab.length; i++) {
        if (ReservationTab[i].id == id) {
            pos = i;
            break;
        }

    }
    ReservationTab.splice(pos, 1);
    localStorage.setItem('Reservation', JSON.stringify(ReservationTab));
    location.reload();
}



// function searchObjHouseAndKey() {
//     var connectdUser = localStorage.getItem("connectdUser");
//     var MaisonsHotesTab = JSON.parse(localStorage.getItem('MaisonsHotes') || "[]");
//     var foundHouseId = []; // Tableau pour stocker les maisons trouvées

//     for (let i = 0; i < MaisonsHotesTab.length; i++) {
//         // Vérifier si l'OwnerId correspond à l'utilisateur connecté
//         if (MaisonsHotesTab[i].OwnerId=== connectdUser) {
//             foundHouseId.push(MaisonsHotesTab[i]); // Ajouter la maison au tableau
//         }
//     }

//     return foundHouseId; // Retourner le tableau contenant la maison trouvée
// }
// function searchRoomIdHouse() {
//     var T = searchObjHouseAndKey();
//     var RoomTab = JSON.parse(localStorage.getItem('Room') || "[]");
//     var myRoom = [];
//     for (let i = 0; i < T.length; i++) {
//         for (let j = 0; j < RoomTab.length; j++) {
//             if (T[i].id == RoomTab[j].MaisonsHotesId) {
//                 myRoom.push(RoomTab[j]);
//             }
//         }
//     }
//     return myRoom;
// }


// function displayOwnerRoom() {
//     var MyRoom = searchRoomIdHouse();
//     var content = "";
//     for (let i = 0; i < MyRoom.length; i++) {

//         content = content +
//             `  <tr>
//                                   <td>
//                                       <div class="media">
//                                           <div class="d-flex">
//                                             <span >${MyRoom[i].id}</span>
//                                           </div>
//                                       </div>
//                                   </td>
//                             <td>
//                                       <div class="media">
//                                           <div class="d-flex">
//                                             <span>${MyRoom[i].MaisonsHotesId}</span>
//                                           </div>
//                                       </div>
//                                   </td>
//                                   <td>
//                                       <div class="media">
//                                           <div class="d-flex">
//                                             <span>${MyRoom[i].RoomNumber}</span>
//                                           </div>
//                                       </div>
//                                   </td>
//                                    <td>
//                                       <div class="media">
//                                           <div class="d-flex">
//                                             <span>${MyRoom[i].PrixNuit}</span>

//                                           </div>
//                                       </div>
//                                   </td>
//                                     <td>
//                                       <div class="media">
//                                           <div class="d-flex">
//                                             <span>${MyRoom[i].CapaciteRoom}</span>
//                                           </div>
//                                       </div>
//                                   </td>
//                                    <td>
//                                       <div class="media">
//                                           <div class="d-flex">
//                                             <span>${MyRoom[i].Category}</span>

//                                           </div>
//                                       </div>
//                                   </td>
//                                   <td>
//                                       <div class="media">
//                                           <div class="d-flex">
//                                          <button type="button" class="btn btn-warning"  onclick="editAdminRoom(${RoomTab[i].id})">Edit</button>
//                                            </div>
//                                          <div class="d-flex">
//                                           <button type="button" class="btn btn-danger"   onclick="deletAdminRoom(${RoomTab[i].id})">Delete</button>
//                                            </div>

//                                       </div>
//                                   </td>
//                                 </tr> `
//     }

//     document.getElementById("OwnerRoom").innerHTML = content;

// }
function searchObjHouseAndKey() {
    var connectdUser = localStorage.getItem("connectdUser");
    if (!connectdUser) {
        console.error("Utilisateur connecté non trouvé");
        return [];
    }

    var MaisonsHotesTab = JSON.parse(localStorage.getItem('MaisonsHotes') || "[]");
    return MaisonsHotesTab.filter(house => house.OwnerId === connectdUser);
}

function searchRoomIdHouse() {
    var T = searchObjHouseAndKey();
    var RoomTab = JSON.parse(localStorage.getItem('Room') || "[]");
    return RoomTab.filter(room => T.some(house => String(house.id) === String(room.MaisonsHotesId)));
}

function displayOwnerRoom() {
    var MyRoom = searchRoomIdHouse();
    var content = "";
    for (let i = 0; i < MyRoom.length; i++) {
        content = content + `
               <tr>
                <td>
                    <div class="media">
                        <div class="d-flex">
                            <span>${MyRoom[i].id}</span>
                        </div>
                    </div>
                </td>
                <td>
                    <div class="media">
                        <div class="d-flex">
                            <span>${MyRoom[i].MaisonsHotesId}</span>
                        </div>
                    </div>
                </td>
                <td>
                    <div class="media">
                        <div class="d-flex">
                            <span>${MyRoom[i].RoomNumber}</span>
                        </div>
                    </div>
                </td>
                <td>
                    <div class="media">
                        <div class="d-flex">
                            <span>${MyRoom[i].PrixNuit}</span>
                        </div>
                    </div>
                </td>
                <td>
                    <div class="media">
                        <div class="d-flex">
                            <span>${MyRoom[i].CapaciteRoom}</span>
                        </div>
                    </div>
                </td>
                <td>
                    <div class="media">
                        <div class="d-flex">
                            <span>${MyRoom[i].Category}</span>
                        </div>
                    </div>
                </td>
                <td>
                     <div class="btn-group-owner" role="group">
                            <button type="button" class="btn-owner btn-warning-owner" onclick="editOwnerRoom(${MyRoom[i].id})">Edit</button>
                            <button type="button" class="btn-owner btn-danger-owner" onclick="deletOwnerRoom(${MyRoom[i].id})">Delete</button>
                        </div>
                </td>
            </tr>`;
    }

    var tableElement = document.getElementById("OwnerRoom");
    if (tableElement) {
        tableElement.innerHTML = content;
    } else {
        console.error("Élément avec ID 'OwnerRoom' introuvable");
    }
}



function deletOwnerRoom(id) {
    // Retrieve the 'Room' data from localStorage
    var RoomTab = JSON.parse(localStorage.getItem('Room') || "[]");

    // Remove all rooms related to the house with the given id
    for (let i = 0; i < RoomTab.length; i++) {
        if (RoomTab[i].id == id) {
            pos = i;
            break;
        }
    }
    RoomTab.splice(pos, 1);
    localStorage.setItem('Room', JSON.stringify(RoomTab));
    location.reload();

}


function editOwnerRoom(id) {
    var Room = searchObjByIdAndKey(id, 'Room')

    var content = `  
      <div class="login_form_inner">
                          <div class="row login_form" >
                          
                              <div class="col-md-12 form-group">
                                  <input type="number" class="form-control" id='newPrice' value='${Room.PrixNuit}'
                              >
  
                              </div>
                              <div class="col-md-12 form-group">
                                    <select class="form-select" id='newCapacity' aria-label="Capacité">
                                    <option selected disabled="disabled">Capacité</option>
                                    <option value="1 à 2 personnes ${Room.CapaciteRoom}">1 à 2 personnes
                                    </option>
                                    <option value="2 à 3 personnes ${Room.CapaciteRoom}">2 à 3 personnes</option>
                                    <option value="2 à 4 personnes ${Room.CapaciteRoom}"> 2 à 4 personnes</option>
                                    <option value="2 personnes ${Room.CapaciteRoom}"> 2 personnes</option>
                                    <option value=" 3 à 5 personnes ${Room.CapaciteRoom}"> 3 à 5 personnes</option>
                                </select>
                          </div>
                              <div class="col-md-12 form-group">
                                  <button type="submit" value="submit" class="primary-btn" onclick="enregistereditOwnerRoom(${id})">Confirm Edit</button>
                                  <span id=""></span>
                              </div>
                      </div>`
    document.getElementById("editOwnerRoom").innerHTML = content;
}

function enregistereditOwnerRoom(id) {
    var RoomTab = JSON.parse(localStorage.getItem('Room') || "[]");
    var newPrice = document.getElementById('newPrice').value;
    var newStock = document.getElementById('newCapacity').value;

    for (let i = 0; i < RoomTab.length; i++) {
        if (RoomTab[i].id == id) {
            RoomTab[i].PrixNuit = newPrice;
            RoomTab[i].CapaciteRoom = newStock;
            break;
        }
    }
    localStorage.setItem('Room', JSON.stringify(RoomTab));
    location.reload();
}


{/* <li><a href="signup.html">Signup</a></li> */}

function generateHeader() {
    var connectdUserId = localStorage.getItem("connectdUser");
    var connectdUser = searchObjByIdAndKey(connectdUserId, 'users');
    var content = "";
    if (connectdUserId) {
        //User is a client
        if (connectdUser.Role == "Client") {
            content = ` 
  <div class="container">
            <div class="row">
                <div class="col-12">
                    <nav class="main-nav">
                        <!-- ***** Logo Start ***** -->
                        <a href="index.html" class="logo">
                            <h1>Villa</h1>
                        </a>
                        <!-- ***** Logo End ***** -->
                        <!-- ***** Menu Start ***** -->
                        <ul class="nav">
                            <li><a href="index.html">Home</a></li>
                            <li><a href="maison.html">Maisons d'Hôtes</a></li>
                            <li><a href="profile.html">Profile</a></li>
                            <li><a href="search.html">search</a></li>
                            <li><a href="basket.html">Basket</a></li>
                            <li><a href="contact.html">Contact Us</a></li>
                            <li class="nav-item"><button class="nav-link btn btn-link"   onclick="logOut()" href="index.html">LogOut</button></li>
                            <li><a href="reservation.html"><i class="fa fa-calendar"></i> Schedule a visit</a></li>
                        </ul>
                        <a class='menu-trigger'>
                            <span>Menu</span>
                        </a>
                        <!-- ***** Menu End ***** -->
                    </nav>
                </div>
            </div>
        </div>
   `

        } else if (connectdUser.Role == "Owner") {
            content = `    <div class="container">
            <div class="row">
                <div class="col-12">
                    <nav class="main-nav">
                        <!-- ***** Logo Start ***** -->
                        <a href="index.html" class="logo">
                            <h1>Villa</h1>
                        </a>
                        <!-- ***** Logo End ***** -->
                        <!-- ***** Menu Start ***** -->
                        <ul class="nav">
                            <li><a href="index.html">Home</a></li>
                            <li><a href="addMaisonsHôtes.html"> ADD Maisons d'Hôtes</a></li>
                            <li><a href="profile.html">Profile</a></li>
                            <li><a href="Owner.html">Dashbord</a></li>
                            <li><a href="contact.html">Contact Us</a></li>
                            <li class="nav-item"><button class="nav-link btn btn-link"   onclick="logOut()" href="index.html">LogOut</button></li>
                        </ul>
                        <a class='menu-trigger'>
                            <span>Menu</span>
                        </a>
                        <!-- ***** Menu End ***** -->
                    </nav>
                </div>
            </div>
        </div>
    `

        }
        else {
            content = `    <div class="container">
            <div class="row">
                <div class="col-12">
                    <nav class="main-nav">
                        <!-- ***** Logo Start ***** -->
                        <a href="index.html" class="logo">
                            <h1>Villa</h1>
                        </a>
                        <!-- ***** Logo End ***** -->
                        <!-- ***** Menu Start ***** -->
                        <ul class="nav">
                            <li><a href="index.html">Home</a></li>
                            <li><a href="profile.html">Profile</a></li>
                            <li><a href="admin.html">Dashbord</a></li>
                            <li><a href="search.html">search</a></li>
                            <li class="nav-item"><button class="nav-link btn btn-link"   onclick="logOut()" href="index.html">LogOut</button></li>
                        </ul>
                        <a class='menu-trigger'>
                            <span>Menu</span>
                        </a>
                        <!-- ***** Menu End ***** -->
                    </nav>
                </div>
            </div>
        </div>`

        }

    }
    else {
        content = `
       <div class="container">
            <div class="row">
                <div class="col-12">
                    <nav class="main-nav">
                        <!-- ***** Logo Start ***** -->
                        <a href="index.html" class="logo">
                            <h1>Villa</h1>
                        </a>
                        <!-- ***** Logo End ***** -->
                        <!-- ***** Menu Start ***** -->
                        <ul class="nav">
                            <li><a href="index.html">Home</a></li>
                            <li><a href="maison.html">Maisons d'Hôtes</a></li>
                            <li><a href="search.html">search</a></li>
                            <li><a href="contact.html">Contact Us</a></li>
                            <li><a href="login.html">Login</a></li>
                            <li><a href="reservation.html"><i class="fa fa-calendar"></i> Schedule a visit</a></li>
                        </ul>
                        <a class='menu-trigger'>
                            <span>Menu</span>
                        </a>
                        <!-- ***** Menu End ***** -->
                    </nav>
                </div>
            </div>
        </div>
         `

    }
    document.getElementById("Generate Header").innerHTML = content;
}
//  affichage index


function displayIndexMaison() {
    var MaisonsHotesTab = JSON.parse(localStorage.getItem("MaisonsHotes") || "[]");
    var connectedUserId = localStorage.getItem("connectdUser");
    var connectedUser = searchObjByIdAndKey(connectedUserId, 'users');
    var content = "";

    for (let i = 0; i < MaisonsHotesTab.length; i++) {
        
        if (connectedUser.Role === "Client") {
            content = content + `
                <div class="col-lg-4 col-md-6">
                    <div class="item">
                        <a href="property-details.html"><img src="${MaisonsHotesTab[i].ImageHouse}" alt=""></a>
                        <span class="category">${MaisonsHotesTab[i].Mname}</span>
                        <h6>DT${MaisonsHotesTab[i].PrixNuit}</h6>
                        <h4><a href="property-details.html">${MaisonsHotesTab[i].Maddress}</a></h4>
                        <ul>
                            <li>Bedrooms: <span>${MaisonsHotesTab[i].StockRoom}</span></li>
                            <li>Bathrooms: <span>${MaisonsHotesTab[i].StockRoom}</span></li>
                            <li>Area: <span>545m2</span></li>
                            <li>Floor: <span>3</span></li>
                            <li>Parking: <span>6 spots</span></li>
                        </ul>
                        <div class="main-button">
                            <a onclick="regesterIdHouse(${MaisonsHotesTab[i].id})">Schedule a visit</a>
                        </div>
                    </div>
                </div>`;
        } else if (connectedUser.Role === "Owner") {
            content = content + `
                <div class="col-lg-4 col-md-6">
                    <div class="item">
                        <a href="property-details.html"><img src="${MaisonsHotesTab[i].ImageHouse}" alt=""></a>
                        <span class="category">${MaisonsHotesTab[i].Mname}</span>
                        <h6>DT${MaisonsHotesTab[i].PrixNuit}</h6>
                        <h4><a href="property-details.html">${MaisonsHotesTab[i].Maddress}</a></h4>
                        <ul>
                            <li>Bedrooms: <span>${MaisonsHotesTab[i].StockRoom}</span></li>
                            <li>Bathrooms: <span>${MaisonsHotesTab[i].StockRoom}</span></li>
                            <li>Area: <span>545m2</span></li>
                            <li>Floor: <span>3</span></li>
                            <li>Parking: <span>6 spots</span></li>
                        </ul>
                        <div class="main-button">
                            <button type="button" class="btn btn-warning" onclick="goToAddRoom(${MaisonsHotesTab[i].id})">Add Room</button>
                        </div>
                    </div>
                </div>
                 `;
        } else if  (connectedUser.Role === "Admin") {
            content = content + `
                <div class="col-lg-4 col-md-6">
                    <div class="item">
                        <a href="property-details.html"><img src="${MaisonsHotesTab[i].ImageHouse}" alt=""></a>
                        <span class="category">${MaisonsHotesTab[i].Mname}</span>
                        <h6>DT${MaisonsHotesTab[i].PrixNuit}</h6>
                        <h4><a href="property-details.html">${MaisonsHotesTab[i].Maddress}</a></h4>
                        <ul>
                            <li>Bedrooms: <span>${MaisonsHotesTab[i].StockRoom}</span></li>
                            <li>Bathrooms: <span>${MaisonsHotesTab[i].StockRoom}</span></li>
                            <li>Area: <span>545m2</span></li>
                            <li>Floor: <span>3</span></li>
                            <li>Parking: <span>6 spots</span></li>
                        </ul>
                        <div class="main-button">
                            <button type="button" class="btn btn-warning" onclick="goToAddRoom(${MaisonsHotesTab[i].id})">Add Room</button>
                        </div>
                    </div>
                </div>
                 `;
        }else{   content = content + `
            <div class="col-lg-4 col-md-6">
                <div class="item">
                    <a href="property-details.html"><img src="${MaisonsHotesTab[i].ImageHouse}" alt=""></a>
                    <span class="category">${MaisonsHotesTab[i].Mname}</span>
                    <h6>DT${MaisonsHotesTab[i].PrixNuit}</h6>
                    <h4><a href="property-details.html">${MaisonsHotesTab[i].Maddress}</a></h4>
                    <ul>
                        <li>Bedrooms: <span>${MaisonsHotesTab[i].StockRoom}</span></li>
                        <li>Bathrooms: <span>${MaisonsHotesTab[i].StockRoom}</span></li>
                        <li>Area: <span>545m2</span></li>
                        <li>Floor: <span>3</span></li>
                        <li>Parking: <span>6 spots</span></li>
                    </ul>
                    <div class="main-button">
                        <a onclick="regesterIdHouse(${MaisonsHotesTab[i].id})">Schedule a visit</a>
                    </div>
                </div>
            </div>`;}

    }

    document.getElementById("MaisonOwnerDiv").innerHTML = content;
}

function goToAddRoom(id) {
    localStorage.setItem("HouseId", id);
    location.replace("addRoom.html");
}



// function addRoom_Room() {
//     var HouseId = localStorage.getItem("HouseId");
//     var MaisonsHotesId = HouseId;

//     // Récupérer les valeurs des champs du formulaire
//     var price = document.getElementById("PrixNuitRoom").value;
//     var capacite = document.getElementById("CapaciteRoom").value;
//     var category = document.getElementById("Category").value;
//     var description = document.getElementById("Description").value;

//     // Validation des champs
//     if (!price || !capacite || !category || !description) {
//         alert("Veuillez remplir tous les champs obligatoires.");
//         return;
//     }

//     // Validation du prix
//     var isPriceValid = pricVal(price, 0);
//     if (!isPriceValid) {
//         validUser(isPriceValid, "Price must be greater than 0", "priceError");
//         return;
//     }

//     // Vérification des images
//     var fileInput = document.getElementById("roomImages");
//     if (!fileInput || fileInput.files.length < 3) {
//         alert("Veuillez sélectionner au moins 3 images.");
//         return;
//     }

//     // Charger les données des chambres existantes
//     var RoomTab = JSON.parse(localStorage.getItem("Room") || "[]");

//     // Conversion des images en Base64 (sans Promise.all)
//     var imagesBase64 = [];
//     var fileCount = fileInput.files.length >= 3 ? 3 : fileInput.files.length; // Limiter à 3 fichiers
//     for (var i = 0; i < fileCount; i++) {
//         var file = fileInput.files[i];
//         if (file) {
//             var reader = new FileReader();
//             reader.onload = (function (index) {
//                 return function (e) {
//                     imagesBase64[index] = e.target.result;

//                     // Si toutes les images sont converties
//                     if (imagesBase64.length === fileCount && !imagesBase64.includes(undefined)) {
//                         // Création de l'objet Room
//                         var Room = {
//                             id: generateId(RoomTab),
//                             PrixNuit: price,
//                             RoomNumber: generateRoom(RoomTab),
//                             CapaciteRoom: capacite,
//                             Category: category,
//                             Description: description,
//                             RoomImages: imagesBase64, // Tableau contenant 3 images en Base64
//                             MaisonsHotesId: MaisonsHotesId,
//                         };

//                         // Ajout de la nouvelle chambre dans le tableau et enregistrement dans localStorage
//                         RoomTab.push(Room);
//                         localStorage.setItem("Room", JSON.stringify(RoomTab));

//                         alert("Ajout de la chambre réussi !");
//                         location.replace("index.html");
//                     }
//                 };
//             });
//             reader.readAsDataURL(file);
//         } else {
//             alert("Erreur lors de la lecture du fichier.");
//             return;
//         }
//     }
// }


function checkAvailabilityPasConecter(event) {
    event.preventDefault();
    // Récupérer les dates saisies par l'utilisateur
    var checkInDate = new Date(document.getElementById("checkInDate").value);
    var checkOutDate = new Date(document.getElementById("checkOutDate").value);

    // Validation des dates
    if (!checkInDate || !checkOutDate || checkInDate >= checkOutDate) {
        alert("Veuillez saisir des dates valides. La date de départ doit être postérieure à la date d'arrivée.");
        return;
    }

    // Récupérer les chambres et les réservations enregistrées dans le localStorage
    var RoomTab = JSON.parse(localStorage.getItem("Room") || "[]");
    var ReservationsTab = JSON.parse(localStorage.getItem("Reservations") || "[]");

    // Vérifier si des chambres existent
    if (RoomTab.length === 0) {
        alert("Aucune chambre n'est enregistrée.");
        return;
    }

    // Filtrer les chambres disponibles
    var availableRooms = RoomTab.filter(room => {
        // Vérifier si cette chambre est réservée pour les dates spécifiées
        var isReserved = ReservationsTab.some(reservation => {
            var checkInMs = new Date(checkInDate).getTime(); // Convertir en millisecondes
            var checkOutMs = new Date(checkOutDate).getTime(); // Convertir en millisecondes
            var reservedCheckIn = new Date(reservation.CheckInDate).getTime(); // Convertir en millisecondes
            var reservedCheckOut = new Date(reservation.CheckOutDate).getTime(); // Convertir en millisecondes

            return (
                reservation.RoomId === room.id &&
                // Ajouter la logique de vérification des périodes
                !(
                    (checkInMs >= reservedCheckIn && checkOutMs <= reservedCheckOut) ||
                    (checkInMs <= reservedCheckIn && checkOutMs <= reservedCheckOut && checkOutMs >= reservedCheckIn) ||
                    (checkInMs <= reservedCheckIn && checkInMs >= reservedCheckIn && checkOutMs >= reservedCheckOut)
                )
            );
        });

        return !isReserved; // Inclure uniquement les chambres non réservées
    });

    // Générer le contenu pour afficher les chambres disponibles
    var content = "";
    if (availableRooms.length > 0) {
        for (var i = 0; i < availableRooms.length; i++) {
            content = content + `
            <div class="col-lg-4 col-md-6">
                    <div class="item">
                    <div class="card" style="width: 18rem; margin-right: 15px;">
                        <img src="${availableRooms[i].RoomImages[0]}" class="card-img-top" alt="Room image">
                        <div class="card-body">
                            <h5 class="card-title">Room Number: ${availableRooms[i].RoomNumber}</h5>
                            <h6>${availableRooms[i].PrixNuit} DT</h6>
                            <p class="card-text">${availableRooms[i].Description}</p>
                            <a href="#" class="btn btn-primary" onclick="goToDisplay(${RoomTab[i].id})">Display</a>
                        </div>
                    </div>
                </div>
            </div>
            `;
        
                ;
        }
   
    // Afficher les résultats dans une section spécifique de la page
    document.getElementById("availabilityResults").innerHTML = content;
  
} else {
    content = `<p>Aucune chambre disponible pour les dates sélectionnées.</p>`;
    alert("Aucune chambre disponible !");
}

}

//function vedio annonce 
function saveVideo() {
    // Récupérer l'ID de l'utilisateur connecté
    var connectedUserId = localStorage.getItem("connectedUser");
    // Récupérer ou initialiser le tableau de vidéos
    var videoTab = JSON.parse(localStorage.getItem("videoMaison") || "[]");

    // Récupérer le fichier vidéo
    var videoFile = document.getElementById("videoUpload").files[0];
    if (videoFile) {
        const reader = new FileReader();

        reader.onload = function (event) {
            // Créer l'objet vidéo avec l'ID utilisateur et la vidéo encodée en base64
            var videoMaisonObj = {
                id: generateId(videoTab),
                IdOwner: connectedUserId,
                videoData: event.target.result, // Vidéo encodée en base64
            };

            // Ajouter l'objet dans le tableau et l'enregistrer dans localStorage
            videoTab.push(videoMaisonObj);
            localStorage.setItem("videoMaison", JSON.stringify(videoTab));

            alert("Vidéo enregistrée avec succès.");
        };

        reader.readAsDataURL(videoFile); // Lire le fichier vidéo en base64
    } else {
        alert("Veuillez sélectionner une vidéo à enregistrer.");
    }
}

// Fonction pour générer un ID unique
function generateId(videoTab) {
    return videoTab.length > 0 ? Math.max(...videoTab.map((v) => v.id)) + 1 : 1;
}

// Fonction pour charger la dernière vidéo depuis localStorage au chargement de la page
window.onload = function () {
    var videoTab = JSON.parse(localStorage.getItem("videoMaison") || "[]");

    if (videoTab.length > 0) {
        // Charger la dernière vidéo ajoutée
        var lastVideo = videoTab[videoTab.length - 1];
        const videoPreview = document.getElementById("videoPreview");
        videoPreview.src = lastVideo.videoData;
    }
};

//generater index
function generaterIndex() {
    var connectdUserId = localStorage.getItem("connectdUser");
    var connectdUser = searchObjByIdAndKey(connectdUserId, 'users');
    var content = "";
    if (connectdUserId) {
        //User is a client
        if (connectdUser.Role == "Client") {
            content = ` 
   <div class="col-lg-6  ">
    <div class="section-content">
      <div class="image-overlay">
        <img src="assets/images/Services Premium.webp" alt="Contact Us" class="service-image">
        <div class="text-overlay">
          <div class="service-tex ">
            <h5>Offrez-vous l'excellence avec nos Services Premium, où chaque détail compte.</h5>
          </div>
          <div>
            <button type="button" class="service-button " onclick="window.location.href='services.html'">Découvrir nos
              services</button>
          </div>
        </div>
      </div>
    </div>
  </div>

  <div class="video section">
    <div class="container">
      <div class="row">
        <div class="col-lg-4 offset-lg-4">
          <div class="section-heading text-center">
            <h6>| Video View</h6>
            <h2>Get Closer View & Different Feeling</h2>
          </div>
        </div>
      </div>
    </div>
  </div>
  <div class="video-content">
    <div class="container">
      <div class="row">
        <div class="col-lg-10 offset-lg-1">
          <div class="video-frame">
            <img src="assets/images/video-frame.jpg" alt="">
            <a href="https://youtube.com" target="_blank"><i class="fa fa-play"></i></a>
          </div>
        </div>
      </div>
    </div>
  </div>
   `

        } else if (connectdUser.Role == "Owner") {
            content = `     <div class="video section">
    <div class="container">
      <div class="row">
        <div class="col-lg-4 offset-lg-4">
          <div class="section-heading text-center">
            <h6>| Video View</h6>
            <h2>Get Closer View & Different Feeling</h2>
          </div>
        </div>
      </div>
    </div>
  </div>
  <div class="col-lg-6">
    <div class="section-content" style="margin-top: -250px; margin-bottom: 180px; margin-left: 580px; width: 250px;"  >
      <input type="file" id="videoUpload" accept="video/*" onchange="saveVideo()" style="display: none;">
      <button 
        onclick="document.getElementById('videoUpload').click()" 
        style="background-color: green; color: white; border: none; padding: 20px 30px; border-radius: 5px; cursor: pointer;">
        Ajouter une Vidéo
      </button>
  
      <!-- Lecteur vidéo pour prévisualisation -->
      <video id="videoPreview" controls style="width: 100%; margin-top: 10px; display: none; border-radius: 5px;">
        Votre navigateur ne supporte pas la lecture de vidéos.
      </video>
    </div>
  </div>
  

    `

        }
        else {
            content = `     <div class="video section">
    <div class="container">
      <div class="row">
        <div class="col-lg-4 offset-lg-4">
          <div class="section-heading text-center">
            <h6>| Video View</h6>
            <h2>Get Closer View & Different Feeling</h2>
          </div>
        </div>
      </div>
    </div>
  </div>
  <div class="col-lg-6">
    <div class="section-content" style="margin-top: -250px; margin-bottom: 180px; margin-left: 580px; width: 250px;"  >
      <input type="file" id="videoUpload" accept="video/*" onchange="saveVideo()" style="display: none;">
      <button 
        onclick="document.getElementById('videoUpload').click()" 
        style="background-color: green; color: white; border: none; padding: 20px 30px; border-radius: 5px; cursor: pointer;">
        Ajouter une Vidéo
      </button>
  
      <!-- Lecteur vidéo pour prévisualisation -->
      <video id="videoPreview" controls style="width: 100%; margin-top: 10px; display: none; border-radius: 5px;">
        Votre navigateur ne supporte pas la lecture de vidéos.
      </video>
    </div>
  </div>
  `

        }

    }
    else {
        content = `
        <div class="col-lg-6  ">
    <div class="section-content">
      <div class="image-overlay">
        <img src="assets/images/Services Premium.webp" alt="Contact Us" class="service-image">
        <div class="text-overlay">
          <div class="service-tex ">
            <p> This is a wider card with supporting text below as a natural lead-in to additional content.
              This content is a little bit longer.</p>
          </div>
          <div>
            <button type="button" class="service-button " onclick="window.location.href='services.html'">Découvrir nos
              services</button>
          </div>
        </div>
      </div>
    </div>
  </div>

  <div class="video section">
    <div class="container">
      <div class="row">
        <div class="col-lg-4 offset-lg-4">
          <div class="section-heading text-center">
            <h6>| Video View</h6>
            <h2>Get Closer View & Different Feeling</h2>
          </div>
        </div>
      </div>
    </div>
  </div>
  <div class="video-content">
    <div class="container">
      <div class="row">
        <div class="col-lg-10 offset-lg-1">
          <div class="video-frame">
            <img src="assets/images/video-frame.jpg" alt="">
            <a href="https://youtube.com" target="_blank"><i class="fa fa-play"></i></a>
          </div>
        </div>
      </div>
    </div>
  </div>
         `

    }
    document.getElementById("GenerateIndex").innerHTML = content;
}