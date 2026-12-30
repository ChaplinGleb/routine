function clearAllCheckbox() {
        document.querySelectorAll('.multiselect .selection ul li input').forEach(el => {
            el.parentElement.className == "selected" ? el.click() : ''
        })
    }

    function createElem(type, id, className, text) {
        let btn = document.createElement('button');
        btn.type = type;
        btn.id = id;
        btn.className = className;
        btn.textContent = text;
        filterBlock.append(btn)
    }

    function select(name, data, filter) {
        document.querySelectorAll(`.stat_filter select[name="${name}"] option`).forEach(item => {
            for (let option in data[filter]) {
                if (item.innerHTML != data[filter][option]) {
                    item.selected = false
                } else {
                    item.selected = true
                }
            }
        })
    }

    function checkOption(data) {
        for (let filter in data) {
            if (filter == "В строках") {
                select("col", data, filter)
            } else if (filter == "В столбцах") {
                select("row", data, filter)
            } else if (filter == "На дату") {
                select("d", data, filter)
            } else {
                for (let option in data[filter]) {
                    for (let i = 0; i < inputsBlock.length; i++) {
                        let inputs = inputsBlock[i].querySelectorAll('.selection ul li input')
                        let codeInput = inputs[0].getAttribute('name')
                        if (codeInput.includes(codesDB[filter])) {
                            for (let b = 0; b < inputs.length; b++) {
                                if (inputs[b].nextElementSibling.innerHTML == data[filter][option]) {
                                    inputs[b].click()
                                }
                            }
                        }
                    }
                }
            }

        }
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

    createElem("button", "clear", "button", "Очистить")
    createElem("button", "bpla", "button", "БПЛА")
    createElem("button", "facs", "button", "Факультеты")
    createElem("button", "instits", "button", "Институты")
    createElem("button", "conting", "button", "Контингент")

    userFilter.append(title, filterBlock);

    // Добавление на страницу
    document.body.prepend(userFilter);

    let codesDB = {
        "Факультет": "fakultet_kod",
        "Курс": "kurs",
        "Уровень образования": "kudapost_kod",
        "Специальность (направл.)": "grp_spec_kod",
        "Спец-ия (профиль)": "profile_kod",
        "Форма обучения": "ob_forma_kod",
        "Основа обучения": "ob_osnova_kod",
        "Срок обучения": "srok_kod",
        "Адрес обучения": "zdanie_kod",
        "№ группы": "grp_kod",
        "Статус": "status_kod",
        "Слушатель": "is_slush",
        "Вечерн. на дневном": "is_sps",
        "Староста": "is_starosta",
        "Основание зачисления": "osn_zach_kod",
        "Целевой прием": "target_org_kod",
        "Иностранный язык": "lang_1_kod",
        "Иностранный язык 2": "lang_2_kod",
        "Базовое образование": "obraz_kod",
        "Пол": "pol_kod",
        "Возраст": "age",
        "Год рождения": "birth_year",
        "Гражданство": "gragd_kod",
        "Регион РФ": "pasp_region",
        "Интердеканат": "is_interdecanat",
        "Перегон данных": "peregon_type_kod",
        "Кафедра": "kafedra_kod",
        "Научн.руководитель": "prepod_kod",
        "Общежитие": "hotel_kod",
        "Общеж МСГ корпус": "korpus",
    }

    const commands = {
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
            "Факультет": ["гуманитарный", "сервиса, туризма и гостеприимства", "управления и бизнеса", "экономики, финансов и информационных технологий", "юридический"],
        },
        "instits": {
            "Факультет": ["магистратура", "Международный институт экономики и политики"],
        },
        "conting": {
            "Статус": ["академический отпуск", "должники", "заграничная практика", "заграничная стажировка", "обучается", "отпуск по беременности и родам", "отпуск по уходу за ребенком", "условно переведенный"],
        }

    }

    let inputsBlock = document.querySelectorAll('.multiselect')
    document.querySelectorAll(".user-filter > .filter-block button").forEach(el => {
        if (el.id == "clear") {
            el.addEventListener("click", function() {
                clearAllCheckbox()
            })
        } else {
            el.addEventListener("click", function() {
                checkOption(commands[el.id])
            })
        }
    })
