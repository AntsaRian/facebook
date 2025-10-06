function animateCSS(elOrSelector, animationName, callback) {
    const node = (typeof elOrSelector === 'string')
        ? document.querySelector(elOrSelector)
        : elOrSelector;

    if (!node) {
        // Element introuvable : échouer silencieusement ou logguer
        console.warn("animateCSS: element not found", elOrSelector);
        if (typeof callback === "function") callback();
        return Promise.reject("element not found");
    }

    // Retourne une Promise pour pouvoir utiliser .then(...) si besoin
    return new Promise((resolve) => {
        node.classList.add("animate__animated", animationName);

        function handleAnimationEnd(event) {
        node.classList.remove("animate__animated", animationName);
        node.removeEventListener("animationend", handleAnimationEnd);
        if (typeof callback === "function") callback(event);
        resolve(event);
        }

        node.addEventListener("animationend", handleAnimationEnd);
    });
}

// HOOVER
document.getElementById("nav_center_home").addEventListener("mouseenter", () => {
    animateCSS("#nav_center_home", "animate__bounceIn");
});

document.getElementById("nav_center_video").addEventListener("mouseenter", () => {
    animateCSS("#nav_center_video", "animate__bounceIn");
});

document.getElementById("nav_center_groupe").addEventListener("mouseenter", () => {
    animateCSS("#nav_center_groupe", "animate__bounceIn");
});

document.getElementById("nav_center_game").addEventListener("mouseenter", () => {
    animateCSS("#nav_center_game", "animate__bounceIn");
});

document.getElementById("nav_right_messenger").addEventListener("mouseenter", () => {
    animateCSS("#nav_right_messenger", "animate__bounceIn");
});

document.getElementById("nav_right_notif").addEventListener("mouseenter", () => {
    animateCSS("#nav_right_notif", "animate__bounceIn");
});

document.getElementById("nav_right_user").addEventListener("mouseenter", () => {
    animateCSS("#nav_right_user", "animate__pulse");
});

// Augmente like
// like de Antsa
document.getElementById("like_Antsa").addEventListener("click", (event) => {
    event.preventDefault(); // empêche le rechargement de la page

    let nb_like_elem = document.getElementById("nb_like_Antsa");
    let nb_like = parseInt(nb_like_elem.textContent);
    nb_like += 1;
    nb_like_elem.textContent = nb_like;
});

document.getElementById("like_Antsa2").addEventListener("click", (event) => {
    event.preventDefault(); // empêche le rechargement de la page

    let nb_like_elem = document.getElementById("nb_like_Antsa2");
    let nb_like = parseInt(nb_like_elem.textContent);
    nb_like += 1;
    nb_like_elem.textContent = nb_like;
});

document.getElementById("like_Antsa3").addEventListener("click", (event) => {
    event.preventDefault(); // empêche le rechargement de la page

    let nb_like_elem = document.getElementById("nb_like_Antsa3");
    let nb_like = parseInt(nb_like_elem.textContent);
    nb_like += 1;
    nb_like_elem.textContent = nb_like;
});

// like de Gen-Z
document.getElementById("like_gz").addEventListener("click", (event) => {
    event.preventDefault(); // empêche le rechargement de la page

    let nb_like_elem = document.getElementById("nb_like_gz");
    let nb_like = parseInt(nb_like_elem.textContent);
    nb_like += 1;
    nb_like_elem.textContent = nb_like;
});

document.getElementById("like_gz2").addEventListener("click", (event) => {
    event.preventDefault(); // empêche le rechargement de la page

    let nb_like_elem = document.getElementById("nb_like_gz2");
    let nb_like = parseInt(nb_like_elem.textContent);
    nb_like += 1;
    nb_like_elem.textContent = nb_like;
});

document.getElementById("like_gz3").addEventListener("click", (event) => {
    event.preventDefault(); // empêche le rechargement de la page

    let nb_like_elem = document.getElementById("nb_like_gz3");
    let nb_like = parseInt(nb_like_elem.textContent);
    nb_like += 1;
    nb_like_elem.textContent = nb_like;
});

// like de Mia
document.getElementById("like_mia").addEventListener("click", (event) => {
    event.preventDefault(); // empêche le rechargement de la page

    let nb_like_elem = document.getElementById("nb_like_mia");
    let nb_like = parseInt(nb_like_elem.textContent);
    nb_like += 1;
    nb_like_elem.textContent = nb_like;
});

document.getElementById("like_mia2").addEventListener("click", (event) => {
    event.preventDefault(); // empêche le rechargement de la page

    let nb_like_elem = document.getElementById("nb_like_mia2");
    let nb_like = parseInt(nb_like_elem.textContent);
    nb_like += 1;
    nb_like_elem.textContent = nb_like;
});

document.getElementById("like_mia3").addEventListener("click", (event) => {
    event.preventDefault(); // empêche le rechargement de la page

    let nb_like_elem = document.getElementById("nb_like_mia3");
    let nb_like = parseInt(nb_like_elem.textContent);
    nb_like += 1;
    nb_like_elem.textContent = nb_like;
});

document.getElementById("like_mia4").addEventListener("click", (event) => {
    event.preventDefault(); // empêche le rechargement de la page

    let nb_like_elem = document.getElementById("nb_like_mia4");
    let nb_like = parseInt(nb_like_elem.textContent);
    nb_like += 1;
    nb_like_elem.textContent = nb_like;
});