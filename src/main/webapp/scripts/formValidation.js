const possibleXs = new Set([-4, -3, -2, -1, 0,1, 2, 3, 4]);
const possibleRs = new Set([1.0, 1.5, 2.0, 2.5, 3.0])

const setDefaults = () => {
    // Устанавливаем значения по умолчанию для чекбоксов
    const defaultX = document.querySelector('input[name="x"][value="'+state.x+'.0"]');
    let stater = state.r === 1 || state.r === 2 || state.r === 3 ? state.r  + ".0" : state.r
    const defaultR = document.querySelector('input[name="r"][value="'+stater+'"]');

    if (defaultX) {
        defaultX.checked = true;
    }

    if (defaultR) {
        defaultR.checked = true;
    }

    document.getElementById("y").value = state.y;
}

const validateState = (state, forgraph = false) => {
    if (state.x === null) {
        error.hidden = false;
        error.innerText = "Please select one X value";
        throw new Error("Invalid state");
    }

    if (!possibleXs.has(state.x) && !forgraph) {
        error.hidden = false;
        error.innerText = `X must be in [${[...possibleXs].join(" ,")}]`;
        throw new Error("Invalid state");
    }

    if ((isNaN(state.y) || state.y < -3 || state.y > 3) && !forgraph) {
        error.hidden = false;
        error.innerText = "Y must be in range [-3, 3]";
        throw new Error("Invalid state");
    }

    if (state.r === null) {
        error.hidden = false;
        error.innerText = "Please select one R value";
        throw new Error("Invalid state");
    }

    if (!possibleRs.has(state.r) && !forgraph) {
        error.hidden = false;
        error.innerText = `R must be in [${[...possibleRs].join(" ,")}]`;
        throw new Error("Invalid state");
    }

    // if (forgraph && state.r != 1){
    //     error.hidden = false;
    //     error.innerText = `R must be equals 1 for this`;
    //     throw new Error("Invalid state");
    // }

    error.hidden = true;
};

// Обработчики для чекбоксов X (только один выбор)
document.querySelectorAll('input[name="x"]').forEach(checkbox => {
    checkbox.addEventListener("change", function(ev) {
        if (this.checked) {
            // Снимаем выделение со всех других чекбоксов X
            document.querySelectorAll('input[name="x"]').forEach(otherCheckbox => {
                if (otherCheckbox !== this) {
                    otherCheckbox.checked = false;
                }
            });
            state.x = parseFloat(this.value);
        } else {
            // Если снимаем выделение с текущего, проверяем есть ли другие выбранные
            const anyChecked = Array.from(document.querySelectorAll('input[name="x"]')).some(cb => cb.checked);
            if (!anyChecked) {
                state.x = null;
            }
        }
        setState(state);
    });
});

// Обработчики для чекбоксов R (только один выбор)
document.querySelectorAll('input[name="r"]').forEach(checkbox => {
    checkbox.addEventListener("change", function(ev) {
        if (this.checked) {
            // Снимаем выделение со всех других чекбоксов R
            document.querySelectorAll('input[name="r"]').forEach(otherCheckbox => {
                if (otherCheckbox !== this) {
                    otherCheckbox.checked = false;
                }
            });
            state.r = parseFloat(this.value);
        } else {
            // Если снимаем выделение с текущего, проверяем есть ли другие выбранные
            const anyChecked = Array.from(document.querySelectorAll('input[name="r"]')).some(cb => cb.checked);
            if (!anyChecked) {
                state.r = null;
            }
        }

        setState(state);
    });
});

document.getElementById("y").addEventListener("change", (ev) => {
    state.y = parseFloat(ev.target.value);
    setState(state);
});