// Показать фото
function showPhoto(fileName) {
    var img = document.getElementById("mainPhoto");
    var video = document.getElementById("mainVideo");
    video.pause();
    video.style.display = "none";
    img.src = fileName;
    img.style.display = "block";
}

// Показать видео
function showVideo() {
    var img = document.getElementById("mainPhoto");
    var video = document.getElementById("mainVideo");
    img.style.display = "none";
    video.style.display = "block";
}

// Показать или скрыть пояснение
function toggleInfo(boxId) {
    var box = document.getElementById(boxId);
    if (box.style.display == "block") {
        box.style.display = "none";
    } else {
        box.style.display = "block";
    }
}

// Открыть или закрыть меню на телефоне
function toggleMenu() {
    document.getElementById("menu").classList.toggle("open");
}

// Скорость воспроизведения видео
function setSpeed(value) {
    var video = document.getElementById("mainVideo");
    video.playbackRate = Number(value);
}

// Поиск по таблице: прячем строки, где нет введённого текста
var search = document.getElementById("search");
if (search) {
    search.addEventListener("input", function () {
        var text = search.value.toLowerCase();
        var rows = document.querySelectorAll("#inventions tbody tr");
        for (var i = 0; i < rows.length; i++) {
            var rowText = rows[i].textContent.toLowerCase();
            if (rowText.indexOf(text) == -1) {
                rows[i].style.display = "none";
            } else {
                rows[i].style.display = "";
            }
        }
    });
}

// ----- Форма связи и localStorage -----
var form = document.getElementById("contactForm");
var savedList = document.getElementById("savedList");
var clearBtn = document.getElementById("clearBtn");



// Достаём сохранённые сообщения
function getMessages() {
    var data = localStorage.getItem("messages");
    if (data) {
        return JSON.parse(data);
    }
    return [];
}

// Выводим сообщения списком
function showMessages() {
    if (!savedList) {
        return;
    }
    savedList.innerHTML = "";
    var messages = getMessages();
    if (messages.length == 0) {
        var empty = document.createElement("li");
        empty.textContent = "Сообщений пока нет";
        savedList.appendChild(empty);
        return;
    }
    for (var i = 0; i < messages.length; i++) {
        var m = messages[i];
        var li = document.createElement("li");
        li.textContent = m.date + " - " + m.name + " (" + m.contact + "), " + m.topic + ": " + m.text;
        savedList.appendChild(li);
    }
}

if (form) {
    form.addEventListener("submit", function (e) {
        e.preventDefault();
        var name = document.getElementById("cname").value.trim();
        var contact = document.getElementById("ccontact").value.trim();
        var topic = document.getElementById("ctopic").value;
        var text = document.getElementById("cmessage").value.trim();

        // проверка полей
        var digits = contact.replace(/\D/g, "").length;
        if (name.length < 2) {
            showNotice("Ошибка", "Введите имя (не меньше 2 букв)", "error");
            return;
        }
        if (contact.indexOf("@") == -1 && digits < 6) {
            showNotice("Ошибка", "Введите email или телефон", "error");
            return;
        }
        if (text.length < 5) {
            showNotice("Ошибка", "Сообщение слишком короткое", "error");
            return;
        }

        var messages = getMessages();
        messages.push({
            date: new Date().toLocaleString("ru-RU"),
            name: name,
            contact: contact,
            topic: topic,
            text: text
        });
        localStorage.setItem("messages", JSON.stringify(messages));
        form.reset();
        showMessages();
        showNotice("Готово", "Сообщение сохранено", "success");
    });
}

if (clearBtn) {
    clearBtn.addEventListener("click", function () {
        localStorage.removeItem("messages");
        showMessages();
    });
}

showMessages();
