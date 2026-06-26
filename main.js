function fakeApiServer(message) {
    return new Promise((resolve, reject) => {
        if (/^.{31,}$/.test(message)) {
            reject(new Error("Ошибка длины SMS"));
        } else {
            resolve({ status: 200, data: "Server received: " + message });
        }
    });
}


function sendNotification(message) {
    if (message === "") {
        throw new Error("Текст уведомления не может быть пустым");
    }
    return fakeApiServer(message);
}

function executeScenario(testData) {
    try {
        sendNotification(testData)
            .then((response) => {
                console.log("Успешно отправлено!");
                console.log(response);
            })
            .catch((error) => {
                console.log(`Ошибка отправки: [${error.message}].`);
            })
            .finally(() => {
                console.log("Очистка буфера отправки.");
            });
    } catch (syncError) {
        console.log(`Ошибка отправки: [${syncError.message}].`);
        console.log("Очистка буфера отправки.");
    }
}

executeScenario("Привет!");
executeScenario("");
executeScenario("Приветтик! Как твои дела? Что делаешь?");