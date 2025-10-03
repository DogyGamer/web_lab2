// Получаем данные из hidden input

const loadHistory = () => {
    const historyJson = document.getElementById('historyData').value;
    const historyData = JSON.parse(historyJson);
    console.log('Parsed history:', historyData);
    return historyData;
}


const default_state = {
    x: 0,
    y: 0,
    r: 1,
};
const loadState = () => {
    let state = default_state;
    if (localStorage.getItem("state")){
        state = JSON.parse(localStorage.getItem("state"));
    }
    console.log("loading state", state)
    return state
}

const setState = (state) => {
    localStorage.setItem("state", JSON.stringify(state));
    console.log("Saving state", state);
}