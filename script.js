const rules = [
    {
        test: p => p.length >= 12,
        tip: "Сделайте не менее 12 символов"
    },
    {
        test: p => /[a-zа-яё]/.test(p),
        tip: "Добавьте строчные буквы"
    },
    {
        test: p => /[A-ZА-ЯЁ]/.test(p),
        tip: "Добавьте заглавные буквы"
    },
    {
        test: p => /[0-9]/.test(p),
        tip: "Добавьте цифры"
    },
    {
        test: p => /[^A-Za-zА-Яа-яЁё0-9]/.test(p),
        tip: "Добавьте спецсимволы"
    }
];

document.addEventListener("DOMContentLoaded", function () {

    const button = document.getElementById("check");
    const passwordInput = document.getElementById("password");
    const result = document.getElementById("result");
    const tips = document.getElementById("tips");

    button.addEventListener("click", function () {

        const password = passwordInput.value;

        const failed = rules.filter(rule => !rule.test(password));
        const score = rules.length - failed.length;

        if (score <= 2) {
            result.textContent = "Слабый пароль";
            result.style.color = "red";
        } 
        else if (score <= 4) {
            result.textContent = "Средний пароль";
            result.style.color = "orange";
        } 
        else {
            result.textContent = "Надёжный пароль";
            result.style.color = "green";
        }

        tips.innerHTML = "";

        failed.forEach(function (rule) {
            const li = document.createElement("li");
            li.textContent = rule.tip;
            tips.appendChild(li);
        });

    });

});
