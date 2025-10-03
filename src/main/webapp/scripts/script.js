"use strict";

let state = default_state;
const url = ""
const error = document.getElementById("error");


document.getElementById("data-form").addEventListener("submit", async function (ev) {
    ev.preventDefault();
    validateState(state);

    const response = await fetch(url+"controller", {
        method: "POST",
        body: JSON.stringify(state)
    }).then(async (resp)=>{
        if (resp.ok) {
            const result = await resp.json();
            console.log(result);
            refresh();
        } else {

        }
    });
});

document.getElementsByClassName("clear-history")[0].addEventListener("click", (ev) => {
    fetch(url + "controller/clear", {
        method: "POST"
    }).then(r=> {
        refresh();
    });

});


const refresh = () => {
    window.location.reload();
}

window.onload = () => {
    state = loadState();
    loadHistory();
    drawGraph();
    setupCanvasClick();
    setDefaults();
}