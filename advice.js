const adviceContainer = document.getElementById("advice");
const idContainer = document.getElementById("id");
const btn = document.getElementById("btn");

const url = "https://api.adviceslip.com/advice";


let getadvice = () => {
    adviceContainer.classList.remove("fade");
    fetch(url)
        .then((data) => data.json())
        .then((item) => {
            adviceContainer.textContent = item.slip.advice;
            idContainer.textContent = `Advice ID: ${item.slip.id}`;
            console.log(item.slip.id);
        });

}

btn.addEventListener("click", getadvice);
getadvice();
