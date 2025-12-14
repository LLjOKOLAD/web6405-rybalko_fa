// ===== КЛАСС ПОЛЬЗОВАТЕЛЯ =====
class CatUser {
    constructor(name, email, age, breed, agree) {
        this.name = name;
        this.email = email;
        this.age = age;
        this.breed = breed;
        this.agree = agree;
    }

    print() {
        console.log("========== ДАННЫЕ ПОЛЬЗОВАТЕЛЯ ==========");
        console.log("Имя:\t\t", this.name);
        console.log("Email:\t\t", this.email);
        console.log("Возраст:\t", this.age);
        console.log("Порода:\t\t", this.breed);
        console.log("Согласие:\t", this.agree ? "Да" : "Нет");
        console.log("=========================================");
    }
}

// ===== ВСПОМОГАТЕЛЬНАЯ ФУНКЦИЯ ПОДСКАЗОК =====
function showHint(input, message, isValid) {
    let hint = input.nextElementSibling;
    if (!hint || !hint.classList.contains("form__hint")) {
        hint = document.createElement("div");
        hint.className = "form__hint";
        input.after(hint);
    }
    hint.textContent = message;
    hint.style.color = isValid ? "green" : "red";
}

// ===== ОСНОВНАЯ ЛОГИКА =====
document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("registrationForm");
    if (!form) return;

    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const ageInput = document.getElementById("age");
    const breedInput = document.getElementById("breed");
    const agreeInput = document.getElementById("agree");

    // ===== ДИНАМИЧЕСКАЯ ВАЛИДАЦИЯ =====
    nameInput.addEventListener("input", () => {
        const valid = nameInput.value.trim().length >= 2;
        showHint(
            nameInput,
            valid ? "Имя корректно" : "Минимум 2 символа",
            valid
        );
    });

    emailInput.addEventListener("input", () => {
        const valid = emailInput.value.includes("@");
        showHint(
            emailInput,
            valid ? "Email корректен" : "Email должен содержать @",
            valid
        );
    });

    ageInput.addEventListener("input", () => {
        const age = Number(ageInput.value);
        const valid = age > 0 && age < 120;
        showHint(
            ageInput,
            valid ? "Возраст допустим" : "Введите корректный возраст",
            valid
        );
    });

    // ===== ОТПРАВКА ФОРМЫ =====
    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        const user = new CatUser(
            nameInput.value.trim(),
            emailInput.value.trim(),
            ageInput.value,
            breedInput.value,
            agreeInput.checked
        );

        user.print();

        try {
            const response = await fetch(
                "https://jsonplaceholder.typicode.com/posts",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(user)
                }
            );

            if (!response.ok) {
                throw new Error("Ошибка отправки данных");
            }

            const data = await response.json();
            console.log("Ответ сервера:", data);

            alert("Форма успешно отправлена!");
            form.reset();
            clearHints();
        } catch (error) {
            console.error("Ошибка:", error.message);
            alert("Ошибка при отправке формы");
        }
    });
});

function clearHints() {
    document.querySelectorAll(".form__hint").forEach(hint => hint.remove());
}


// ===== АСИНХРОННОЕ ПОЛУЧЕНИЕ ДАННЫХ =====
async function loadRemoteData() {
    try {
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
            throw new Error("Сервер недоступен");
        }

        const data = await response.json();
        console.log("Асинхронно полученные данные:", data);
    } catch (error) {
        console.error("Ошибка загрузки данных:", error.message);
    }
}

// ===== ПЕРВИЧНАЯ ЗАГРУЗКА =====
loadRemoteData();

// ===== ПЕРИОДИЧЕСКИЙ ЗАПРОС (5 МИНУТ) =====
setInterval(() => {
    console.log("Автообновление данных...");
    loadRemoteData();
}, 300000);
