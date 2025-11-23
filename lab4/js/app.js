// js/app.js
class CatUser {
    constructor(name, email, age, breed, agree) {
        this.name = name;
        this.email = email;
        this.age = age;
        this.breed = breed;
        this.agree = agree;
    }

    // Отформатированный вывод в консоль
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

// Обработчик формы — создаёт объект CatUser и вызывает print()
document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("registrationForm");
    if (!form) return;

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const age = document.getElementById("age").value;
        const breed = document.getElementById("breed").value;
        const agree = document.getElementById("agree").checked;

        const user = new CatUser(name, email, age, breed, agree);
        user.print();

        alert("Данные успешно собраны — откройте консоль (F12) для просмотра объекта.");
        form.reset();
    });
});
