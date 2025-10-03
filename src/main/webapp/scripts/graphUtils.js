const drawDots = () => {
    const canvas = document.getElementById('graph');
    const ctx = canvas.getContext('2d');

    const width = canvas.width;
    const height = canvas.height;
    const R = 150;
    const centerX = width / 2;
    const centerY = height / 2;

    function drawDot(x, y, radius, color) {
        ctx.beginPath(); // Start a new path
        ctx.arc(x, y, radius, 0, Math.PI * 2, false); // Create a full circle arc
        ctx.fillStyle = color; // Set the fill color
        ctx.fill(); // Fill the circle
        ctx.closePath(); // Close the path
    }

    let historyData = loadHistory();

    for (let i =0; i < historyData.length; i++) {
        let element = historyData[i];
        if (element.result == true)
            drawDot(centerX + ((element.x / element.r) * R), centerY - ((element.y / element.r) * R), 4, "green")
        else
            drawDot(centerX + ((element.x / element.r) * R), centerY - ((element.y / element.r) * R), 4, "red")
    }
}

const drawAxis = () => {
    const canvas = document.getElementById('graph');
    const ctx = canvas.getContext('2d');

    const width = canvas.width;
    const height = canvas.height;
    const R = 150;
    const centerX = width / 2;
    const centerY = height / 2;
    // Оси координат
    ctx.beginPath();
    // X-axis
    ctx.moveTo(50, centerY);
    ctx.lineTo(width - 50, centerY);
    // Y-axis
    ctx.moveTo(centerX, height - 50);
    ctx.lineTo(centerX, 50);
    ctx.strokeStyle = 'rgba(162, 128, 137, 1)';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Стрелочки для осей
    ctx.beginPath();
    // Стрелочка для оси X
    ctx.moveTo(width - 50, centerY);
    ctx.lineTo(width - 60, centerY - 5);
    ctx.moveTo(width - 50, centerY);
    ctx.lineTo(width - 60, centerY + 5);

    // Стрелочка для оси Y
    ctx.moveTo(centerX, 50);
    ctx.lineTo(centerX - 5, 60);
    ctx.moveTo(centerX, 50);
    ctx.lineTo(centerX + 5, 60);

    ctx.strokeStyle = 'rgba(162, 128, 137, 1)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Подписи осей
    ctx.font = "16px Arial";
    ctx.fillStyle = 'rgba(162, 128, 137, 1)';
    ctx.fillText("x", width - 40, centerY - 10);
    ctx.fillText("y", centerX + 10, 40);


    ctx.fillText("0", centerX + 6, centerY - 6);
    ctx.fillText("R/2", centerX + R / 2 - 6, centerY - 6);
    ctx.fillText("R", centerX + R - 6, centerY - 6);

    ctx.fillText("-R/2", centerX - R / 2 - 18, centerY - 6);
    ctx.fillText("-R", centerX - R - 6, centerY - 6);

    ctx.fillText("R/2", centerX + 6, centerY - R / 2 + 6);
    ctx.fillText("R", centerX + 6, centerY - R + 6);

    ctx.fillText("-R/2", centerX + 6, centerY + R / 2 + 6);
    ctx.fillText("-R", centerX + 6, centerY + R + 6);
}

const drawTriangle = (x1, y1, x2,y2) => {
    const canvas = document.getElementById('graph');
    const ctx = canvas.getContext('2d');

    const width = canvas.width;
    const height = canvas.height;
    const R = 150;
    const centerX = width / 2;
    const centerY = height / 2;
    // Рисование фигур
    ctx.fillStyle = 'rgba(81, 226, 245, 0.6)';
    ctx.strokeStyle = 'rgba(157, 249, 239, 1)';
    ctx.lineWidth = 1.5;

    // Треугольник
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.lineTo(centerX + x1, centerY - y1);
    ctx.lineTo(centerX + x2, centerY - y2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
}

const drawRectangle = (x, y) => {
    const canvas = document.getElementById('graph');
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;
    const centerX = width / 2;
    const centerY = height / 2;
    // Рисование фигур
    ctx.fillStyle = 'rgba(81, 226, 245, 0.6)';
    ctx.strokeStyle = 'rgba(157, 249, 239, 1)';
    ctx.lineWidth = 1.5;
    // Прямоугольник
    ctx.beginPath();
    ctx.rect(centerX, centerY, x, -y);
    ctx.fill();
    ctx.stroke();
}

const drawCircle = (startAngle, endAngle) => {
    const canvas = document.getElementById('graph');
    const ctx = canvas.getContext('2d');

    const width = canvas.width;
    const height = canvas.height;
    const R = 150;
    const centerX = width / 2;
    const centerY = height / 2;
    // Рисование фигур
    ctx.fillStyle = 'rgba(81, 226, 245, 0.6)';
    ctx.strokeStyle = 'rgba(157, 249, 239, 1)';
    ctx.lineWidth = 1.5;

    // Сектор круга
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.arc(centerX, centerY, R / 2, startAngle, endAngle, false);
    ctx.lineTo(centerX, centerY);
    ctx.fill();
    ctx.stroke();
}

const drawGraph = () => {
    const canvas = document.getElementById('graph');
    const ctx = canvas.getContext('2d');

    const width = canvas.width;
    const height = canvas.height;
    const R = 150;
    const centerX = width / 2;
    const centerY = height / 2;

    // Очистка холста
    ctx.clearRect(0, 0, width, height);

    // drawRectangle(R/2, -R);
    // drawCircle(Math.PI /2 , Math.PI);
    // drawTriangle(-R/2, 0, 0, R);

    drawRectangle(R, R /2);
    drawCircle(Math.PI /2 , Math.PI);
    drawTriangle(0, -R/2, R, 0);

    drawAxis();
    drawDots();
}

const setupCanvasClick = () => {
    const canvas = document.getElementById('graph');

    canvas.addEventListener('click', async (event) => {
        const rect = canvas.getBoundingClientRect();
        const R = 150;
        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;

        // Получаем координаты клика относительно canvas
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        let state = loadState();

        // Преобразуем в вашу систему координат
        const xGraph = (((x - centerX) / R)*state.r).toFixed(3);
        const yGraph = (((centerY - y) / R)*state.r).toFixed(3);


        let newstate = {
            x: xGraph,
            y: yGraph,
            r: state.r
        }
        validateState(newstate, true);

        fetch(url + "controller", {
            method: "POST",
            body: JSON.stringify(newstate)
        }).then(async (resp) => {
            if (resp.ok) {
                const result = await resp.json();
                console.log(result);
                refresh();
            } else {
                let err = await resp.json();
                error.hidden = false;
                error.innerText = err.message;
            }
        });

        console.log(`Клик по координатам: x=${xGraph}, y=${yGraph}`);

        // Здесь вы можете использовать координаты для отправки на сервер
        // Например: sendToServer(xGraph, yGraph);
        error.hidden = true;
    });
}