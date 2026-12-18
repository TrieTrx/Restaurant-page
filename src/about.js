function loadAbout() {
    const home = document.querySelector('div#content');
    const h1 = document.createElement('h1');
    h1.textContent = "This is about section";
    home.appendChild(h1);
}

export default loadAbout;