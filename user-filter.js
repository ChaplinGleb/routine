function createElem(type, id, className, text) {
    let btn = document.createElement('button');
    btn.type = type;
    btn.id = id;
    btn.className = className;
    btn.textContent = text;
    filterBlock.append(btn)
}

function checkOption(data) {
    inputs.forEach(input => {
        label = input.nextElementSibling.innerHTML
        
        for (filter in data) {
            for (option in data[filter]) {
                if (filter == "В строках") {
                    type = "col"
                } else if (filter == "В столбцах") {
                    type = "row"
                } else if (filter == "На дату") {
                    type = "d"
                } else {
                    debugger
                    if (label == data[filter][option]) {
                        input.click()
                    }
                }
            }
        }
    })
}

// Создание стилей
const style = document.createElement('style');

style.textContent = `
		.user-filter {
			position: absolute;
			left: 1260px;
			top: 80px;
		}

    .userH2 {
        color: #004930;
				margin-bottom: 15px;
    }

    .filter-block {
        display: flex;
        flex-direction: column;
        gap: 10px;
        width: 150px;
        background-color: #fff;
        border-radius: 5px;
        border: 1px solid grey;
				padding: 10px;
    }

    .user-filter .button {
        display: inline-block;
        padding: 2px 24px;
        background: #efefef;
        border: 1px solid #767676;
        border-radius: 2px;
        cursor: pointer;
        user-select: none;
        transition: all 0.1s;
        font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        font-size: 16px;
    }

    .user-filter .button:hover {
        background: #d5d5d5;
    }

    .user-filter .button:active {
        background: #c8c8c8;
        box-shadow: inset 0 2px 4px #999;
        transform: translateY(1px);
    }
`;

document.head.append(style);

// Создание HTML
const userFilter = document.createElement('div');
userFilter.className = 'user-filter';

const title = document.createElement('h2');
title.className = 'userH2';
title.textContent = 'Фильтры';

const filterBlock = document.createElement('div');
filterBlock.className = 'filter-block';

createElem("button", "bpla", "button", "БПЛА")
createElem("button", "facs", "button", "Факультеты")

userFilter.append(title, filterBlock);

// Добавление на страницу
document.body.prepend(userFilter);

commands = {
    "bpla": {
        "Факультет": ["гуманитарный", "магистратура", "сервиса, туризма и гостеприимства", "управления и бизнеса", "экономики, финансов и информационных технологий", "юридический", "Международный институт экономики и политики"],
        "Уровень образования": ["Бакалавриат", "Специалитет", "Магистратура"],
        "Форма обучения": ["очная"],
        "Основа обучения": ["Бюджет", "Договор"],
        "Статус": ["академический отпуск", "должники", "заграничная практика", "заграничная стажировка", "обучается", "отпуск по беременности и родам", "отпуск по уходу за ребенком", "условно переведенный"],
        "Пол": ["мужской"],
        "Гражданство": ["РОССИЯ"],
        "Интердеканат": ["Нет"],
        "В столбцах": ["Статус"],
    },
    "facs": {
        "Факультет": ["гуманитарный", "магистратура", "сервиса, туризма и гостеприимства", "управления и бизнеса", "экономики, финансов и информационных технологий", "юридический", "Международный институт экономики и политики"],
    }
}

inputs = document.querySelectorAll('.multiselect ul li label input')
document.querySelectorAll(".user-filter > .filter-block button").forEach(el => {
    el.addEventListener("click", function() {
        checkOption(commands[el.id])
    })
})