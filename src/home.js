import backgroundImage from "./img/background-img.jpg";

function loadHome() {
    const home = document.querySelector('div#content');
    const h1 = document.createElement('h1');
    const p = document.createElement('p');
    const img = document.createElement('img');
    h1.textContent = "Banh Mi Restaurant";
    p.textContent = "Home for Vietnam most popular and beloved food";
    img.src = backgroundImage;
    home.appendChild(h1);
    home.appendChild(p);
    home.appendChild(img);
}

export default loadHome;