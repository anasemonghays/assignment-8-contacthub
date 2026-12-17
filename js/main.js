var fullNameInput = document.getElementById("fullName")
var phoneNumberInput = document.getElementById("phoneNumber")
var emailAddressInput = document.getElementById("emailAddress")
var addressInput = document.getElementById("address")
var groupInput = document.getElementById("group")
var notesInput = document.getElementById("notes")
var photoInput = document.getElementById("photoInput")
var isFavoriteInput = document.getElementById("isFavorite")
var isEmergencyInput = document.getElementById("isEmergency")
var rowData = document.getElementById("rowData")
var favoritesList = document.getElementById("favoritesList")
var emergencyList = document.getElementById("emergencyList")

var totalContacts = document.getElementById("totalContacts")
var favoritesCount = document.getElementById("favoritesCount")
var emergencyCount = document.getElementById("emergencyCount")
var contactsCount = document.getElementById("contactsCount")

var searchInput = document.getElementById("searchInput")



var contacts = []

var contactDataFromStorage = localStorage.getItem("contactsData")
if (contactDataFromStorage) {
    contacts = JSON.parse(contactDataFromStorage)
    displayContacts(contacts)
}

function addContact() {
    if (!validateContact()) {
        return
    }

    var contactObject = {
        name: fullNameInput.value,
        phone: phoneNumberInput.value,
        email: emailAddressInput.value,
        address: addressInput.value,
        group: groupInput.value,
        notes: notesInput.value,
        isFavorite: isFavoriteInput.checked,
        isEmergency: isEmergencyInput.checked,
        photo: photoInput.files[0]
            ? "./images/" + photoInput.files[0].name
            : ""
    };

    contacts.push(contactObject)
    localStorage.setItem("contactsData", JSON.stringify(contacts))

    displayContacts()
    clearForm()

    Swal.fire({
        title: "Contact Added!",
        text: "Contact has been added successfully.",
        icon: "success",
        confirmButtonText: "OK"
    })

}


function displayContacts() {

    var box = ""
    var favoritesBox = ""
    var emergencyBox = ""

    var favoriteCounter = 0
    var emergencyCounter = 0

    for (var i = 0; i < contacts.length; i++) {


        box += `
        <div class="col-md-6">
            <div class="contact-card">

                <div class="contact-header">
                    <div class="contact-avatar bg-primary ${contacts[i].isFavorite ? "favorite" : ""} ${contacts[i].isEmergency ? "emergency" : ""}">
                        ${contacts[i].photo
                ? `<img src="${contacts[i].photo}" alt="${contacts[i].name}">`
                : contacts[i].name.charAt(0).toUpperCase()
            }
                    </div>

                    <div class="contact-info">
                        <h4>${contacts[i].name}</h4>
                    </div>
                </div>

                <div class="contact-details">
                    <div class="contact-detail phone">
                        <i class="fas fa-phone"></i>
                        <span>${contacts[i].phone}</span>
                    </div>

                    <div class="contact-detail email">
                        <i class="fas fa-envelope"></i>
                        <span>${contacts[i].email}</span>
                    </div>

                    <div class="contact-detail address">
                        <i class="fas fa-map-marker-alt"></i>
                        <span>${contacts[i].address}</span>
                    </div>
                </div>

                <div class="contact-tags">
                    <span class="tag ${contacts[i].group}">
                        ${contacts[i].group}
                    </span>

                    ${contacts[i].isEmergency ? `
                        <span class="tag emergency">
                            <i class="fas fa-heartbeat"></i> Emergency
                        </span>
                    ` : ""}
                </div>

                <div class="contact-actions">

                    <a href="tel:${contacts[i].phone}" class="contact-action call" title="Call">
                        <i class="fas fa-phone"></i>
                    </a>

                    <a href="mailto:${contacts[i].email}" class="contact-action email" title="Email">
                        <i class="fas fa-envelope"></i>
                    </a>

                    <button class="contact-action favorite ${contacts[i].isFavorite ? "active" : ""}"
                        title="Favorite" onclick="toggleFavorite(${i})">
                        <i class="far fa-star"></i>
                    </button>

                    <button class="contact-action emergency ${contacts[i].isEmergency ? "active" : ""}"
                        title="Emergency" onclick="toggleEmergency(${i})">
                        <i class="far fa-heart"></i>
                    </button>

                    <button class="contact-action" title="Edit"
                        onclick="readyToUpdate(${i})"
                        data-bs-toggle="modal"
                        data-bs-target="#addContactModal">
                        <i class="fas fa-edit"></i>
                    </button>

                    <button class="contact-action delete" title="Delete"
                        onclick="deleteContact(${i})">
                        <i class="fas fa-trash"></i>
                    </button>

                </div>
            </div>
        </div>
        `


        if (contacts[i].isFavorite == true) {

            favoriteCounter++

            favoritesBox += `
                <div class="sidebar-contact-card">

                    <div class="sidebar-contact-avatar" style="background: #3b82f6">
                        ${contacts[i].photo
                    ? `<img src="${contacts[i].photo}" alt="${contacts[i].name}">`
                    : contacts[i].name.charAt(0).toUpperCase()
                }
                    </div>

                    <div class="sidebar-contact-info">
                        <h5>${contacts[i].name}</h5>
                        <p>${contacts[i].phone}</p>
                    </div>

                    <a href="tel:${contacts[i].phone}" class="sidebar-call-btn favorites-call">
                        <i class="fas fa-phone"></i>
                    </a>

                </div>
            `
        }


        if (contacts[i].isEmergency == true) {

            emergencyCounter++

            emergencyBox += `
                <div class="sidebar-contact-card">

                    <div class="sidebar-contact-avatar" style="background: #ef4444">
                        ${contacts[i].photo
                    ? `<img src="${contacts[i].photo}" alt="${contacts[i].name}">`
                    : contacts[i].name.charAt(0).toUpperCase()
                }
                    </div>

                    <div class="sidebar-contact-info">
                        <h5>${contacts[i].name}</h5>
                        <p>${contacts[i].phone}</p>
                    </div>

                    <a href="tel:${contacts[i].phone}" class="sidebar-call-btn emergency-call">
                        <i class="fas fa-phone"></i>
                    </a>

                </div>
            `
        }
    }


    rowData.innerHTML = box

    favoritesList.innerHTML = favoritesBox || "No favorite contacts yet"
    emergencyList.innerHTML = emergencyBox || "No emergency contacts yet"


    totalContacts.innerHTML = contacts.length
    favoritesCount.innerHTML = favoriteCounter
    emergencyCount.innerHTML = emergencyCounter
    contactsCount.innerHTML = contacts.length




}


function toggleFavorite(index) {
    contacts[index].isFavorite = !contacts[index].isFavorite

    localStorage.setItem("contactsData", JSON.stringify(contacts))

    displayContacts()
}

function toggleEmergency(index) {
    contacts[index].isEmergency = !contacts[index].isEmergency

    localStorage.setItem("contactsData", JSON.stringify(contacts))

    displayContacts()
}

function clearForm() {

    fullNameInput.value = ""
    phoneNumberInput.value = ""
    emailAddressInput.value = ""
    addressInput.value = ""
    groupInput.value = ""
    notesInput.value = ""
    photoInput.value = ""
    isFavoriteInput.checked = false
    isEmergencyInput.checked = false

}

function deleteContact(index) {

    Swal.fire({
        title: "Are you sure?",
        text: "You won't be able to undo this action!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#d33",
        cancelButtonColor: "#3085d6",
        confirmButtonText: "Yes, delete it!",
        cancelButtonText: "Cancel"

    }).then((result) => {

        if (result.isConfirmed) {

            contacts.splice(index, 1)

            localStorage.setItem("contactsData", JSON.stringify(contacts))

            displayContacts()

            Swal.fire({
                title: "Deleted!",
                text: "Contact has been deleted.",
                icon: "success"
            })
        }
    })
}


var updateIndex = 0;

function readyToUpdate(index) {

    updateIndex = index

    fullNameInput.value = contacts[index].name
    phoneNumberInput.value = contacts[index].phone
    emailAddressInput.value = contacts[index].email
    addressInput.value = contacts[index].address
    groupInput.value = contacts[index].group
    notesInput.value = contacts[index].notes

    isFavoriteInput.checked = contacts[index].isFavorite
    isEmergencyInput.checked = contacts[index].isEmergency

    document.getElementById("saveContactBtn").classList.add("d-none")
    document.getElementById("updateContactBtn").classList.remove("d-none")

}

function updateContact() {

    if (!validateContact()) {
        return
    }

    var updatedContact = {
        name: fullNameInput.value,
        phone: phoneNumberInput.value,
        email: emailAddressInput.value,
        address: addressInput.value,
        group: groupInput.value,
        notes: notesInput.value,
        isFavorite: isFavoriteInput.checked,
        isEmergency: isEmergencyInput.checked,
        photo: photoInput.files[0]
            ? "./images/" + photoInput.files[0].name
            : contacts[updateIndex].photo || ""
    }

    contacts.splice(updateIndex, 1, updatedContact)

    localStorage.setItem("contactsData", JSON.stringify(contacts))

    displayContacts()

    clearForm()

    document.getElementById("saveContactBtn").classList.remove("d-none")
    document.getElementById("updateContactBtn").classList.add("d-none")

    var modalElement = document.getElementById("addContactModal")
    var modalInstance = bootstrap.Modal.getOrCreateInstance(modalElement)

    modalInstance.hide()

    Swal.fire({
        title: "Contact Updated!",
        text: "Contact has been updated successfully.",
        icon: "success",
        confirmButtonText: "OK"
    })
}

function searchContacts() {

    var searchValue = searchInput.value.toLowerCase()

    var contactCards = document.querySelectorAll(".contact-card")

    for (var i = 0; i < contacts.length; i++) {

        var name = contacts[i].name.toLowerCase()
        var phone = contacts[i].phone
        var email = contacts[i].email.toLowerCase()

        if (
            name.includes(searchValue) ||
            phone.includes(searchValue) ||
            email.includes(searchValue)
        ) {
            contactCards[i].parentElement.style.display = "block"
        }
        else {
            contactCards[i].parentElement.style.display = "none"
        }
    }
}


//validation 

var nameRegex = /^[\u0600-\u06FFa-zA-Z]+(?:\s+[\u0600-\u06FFa-zA-Z]+)*$/
var phoneRegex = /^(?:01[0125]\d{8}|\+201[0125]\d{8})$/
var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

nameRegex.test(fullNameInput.value.trim())
phoneRegex.test(phoneNumberInput.value.trim())
emailRegex.test(emailAddressInput.value.trim())

var nameError = document.getElementById("nameError")
var phoneError = document.getElementById("phoneError")
var emailError = document.getElementById("emailError")

function validateName() {

    var name = fullNameInput.value.trim()

    if (name === "") {
        nameError.innerHTML = "Name is required"
        fullNameInput.classList.add("invalid-input")
        return false
    }

    if (!nameRegex.test(name)) {
        nameError.innerHTML = "Please enter a valid name"
        fullNameInput.classList.add("invalid-input")
        return false
    }

    nameError.innerHTML = ""
    fullNameInput.classList.remove("invalid-input")

    return true
}

function validatePhone() {

    var phone = phoneNumberInput.value.trim()

    if (phone === "") {
        phoneError.innerHTML = "Phone number is required"
        phoneNumberInput.classList.add("invalid-input")
        return false
    }

    if (!phoneRegex.test(phone)) {
        phoneError.innerHTML = "Please enter a valid Egyptian phone number"
        phoneNumberInput.classList.add("invalid-input")
        return false
    }

    phoneError.innerHTML = ""
    phoneNumberInput.classList.remove("invalid-input")

    return true
}

function validateEmail() {

    var email = emailAddressInput.value.trim()

    if (email === "") {
        emailError.innerHTML = ""
        emailAddressInput.classList.remove("invalid-input")
        return true
    }

    if (!emailRegex.test(email)) {
        emailError.innerHTML = "Please enter a valid email address"
        emailAddressInput.classList.add("invalid-input")
        return false
    }

    emailError.innerHTML = ""
    emailAddressInput.classList.remove("invalid-input")

    return true
}

function validateContact() {

    var isNameValid = validateName()
    var isPhoneValid = validatePhone()
    var isEmailValid = validateEmail()

    if (!isNameValid) {
        Swal.fire({
            title: "Missing Name",
            text: "Please enter a name for the contact!",
            icon: "error"
        })
    }
    else if (!isPhoneValid) {
        Swal.fire({
            title: "Invalid Phone",
            text: phoneNumberInput.value.trim() === ""
                ? "Please enter a phone number for the contact!"
                : "Please enter a valid Egyptian phone number!",
            icon: "error"
        })
    }
    else if (!isEmailValid) {
        Swal.fire({
            title: "Invalid Email",
            text: "Please enter a valid email address!",
            icon: "error"
        })
    }

    return isNameValid && isPhoneValid && isEmailValid
}

fullNameInput.addEventListener("input", validateName)

phoneNumberInput.addEventListener("input", validatePhone)

emailAddressInput.addEventListener("input", validateEmail)