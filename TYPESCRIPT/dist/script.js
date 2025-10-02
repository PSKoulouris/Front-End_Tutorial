"use strict";
const form = document.querySelector("form");
form === null || form === void 0 ? void 0 : form.addEventListener('submit', function (event) {
    event.preventDefault();
    console.log("C'est bon, je suis bien soumis");
    const roomInput = document.querySelector('input#newRoom');
    const roomValue = roomInput === null || roomInput === void 0 ? void 0 : roomInput.value;
    // créer la lettre
    const bodyData = {
        roomName: roomValue,
    };
    // Envoyer la lettre par la POST
    fetch('https://chat-api-course.onrender.com/rooms', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(bodyData)
    }).then(res => res.json())
        .then(data => console.log(data))
        .catch(err => console.warn(err));
});
