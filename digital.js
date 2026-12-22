/* AUEZOV LIBRARY — separate linked digital catalog. External books are not hosted here. */
(function(){
'use strict';
const books=[
  {
    "title": "Абай жолы · 1 кітап",
    "author": "Мұхтар Әуезов",
    "lang": "kk",
    "url": "https://adebiportal.kz/kz/books/view/603",
    "source": "adebi",
    "category": "auezov",
    "format": "read",
    "id": "digital-1",
    "shelf": "classic"
  },
  {
    "title": "Абай жолы · 2 кітап",
    "author": "Мұхтар Әуезов",
    "lang": "kk",
    "url": "https://adebiportal.kz/kz/books/view/604",
    "source": "adebi",
    "category": "auezov",
    "format": "read",
    "id": "digital-2",
    "shelf": "classic"
  },
  {
    "title": "Абай жолы · 3 кітап",
    "author": "Мұхтар Әуезов",
    "lang": "kk",
    "url": "https://adebiportal.kz/kz/books/view/abai-zoly-3-kitap__605",
    "source": "adebi",
    "category": "auezov",
    "format": "read",
    "id": "digital-3",
    "shelf": "classic"
  },
  {
    "title": "Путь Абая · том 1",
    "author": "Мухтар Ауэзов",
    "lang": "ru",
    "url": "https://adebiportal.kz/ru/books/view/put-abaia-1-tom__35",
    "source": "adebi",
    "category": "auezov",
    "format": "read",
    "id": "digital-4",
    "shelf": "classic"
  },
  {
    "title": "Путь Абая · том 2",
    "author": "Мухтар Ауэзов",
    "lang": "ru",
    "url": "https://adebiportal.kz/ru/books/view/put-abaia-2-tom__36",
    "source": "adebi",
    "category": "auezov",
    "format": "read",
    "id": "digital-5",
    "shelf": "classic"
  },
  {
    "title": "Путь Абая · том 3",
    "author": "Мухтар Ауэзов",
    "lang": "ru",
    "url": "https://adebiportal.kz/ru/books/view/put-abaia-3-tom__37",
    "source": "adebi",
    "category": "auezov",
    "format": "read",
    "id": "digital-6",
    "shelf": "classic"
  },
  {
    "title": "Путь Абая · том 4",
    "author": "Мухтар Ауэзов",
    "lang": "ru",
    "url": "https://adebiportal.kz/ru/books/view/put-abaia-4-tom__38",
    "source": "adebi",
    "category": "auezov",
    "format": "read",
    "id": "digital-7",
    "shelf": "classic"
  },
  {
    "title": "Повести и рассказы",
    "author": "Мухтар Ауэзов",
    "lang": "ru",
    "url": "https://adebiportal.kz/ru/books/view/povesti-i-rasskazy__63",
    "source": "adebi",
    "category": "auezov",
    "format": "read",
    "id": "digital-8",
    "shelf": "classic"
  },
  {
    "title": "Лихая година",
    "author": "Мухтар Ауэзов",
    "lang": "ru",
    "url": "https://adebiportal.kz/ru/books/view/lixaia-godina__2",
    "source": "adebi",
    "category": "auezov",
    "format": "read",
    "id": "digital-9",
    "shelf": "classic"
  },
  {
    "title": "Красавица в трауре",
    "author": "Мухтар Ауэзов",
    "lang": "ru",
    "url": "https://adebiportal.kz/ru/books/view/10",
    "source": "adebi",
    "category": "auezov",
    "format": "read",
    "id": "digital-10",
    "shelf": "classic"
  },
  {
    "title": "Мұхтар Әуезов · 1-том",
    "author": "Мұхтар Әуезов",
    "lang": "kk",
    "url": "https://adebiportal.kz/kz/books/view/1050",
    "source": "adebi",
    "category": "auezov",
    "format": "read",
    "id": "digital-11",
    "shelf": "classic"
  },
  {
    "title": "Мұхтар Әуезов · 17-том",
    "author": "Мұхтар Әуезов",
    "lang": "kk",
    "url": "https://adebiportal.kz/kz/books/view/muxtar-auezov-17-tom__1052",
    "source": "adebi",
    "category": "auezov",
    "format": "read",
    "id": "digital-12",
    "shelf": "classic"
  },
  {
    "title": "Мұхтар Әуезов · 18-том",
    "author": "Мұхтар Әуезов",
    "lang": "kk",
    "url": "https://adebiportal.kz/kz/books/view/muxtar-auezov-18-tom__1051",
    "source": "adebi",
    "category": "auezov",
    "format": "read",
    "id": "digital-13",
    "shelf": "classic"
  },
  {
    "title": "Мұхтар Әуезов · 21-том",
    "author": "Мұхтар Әуезов",
    "lang": "kk",
    "url": "https://adebiportal.kz/kz/books/view/muxtar-auezov-21-tom__1066",
    "source": "adebi",
    "category": "auezov",
    "format": "read",
    "id": "digital-14",
    "shelf": "classic"
  },
  {
    "title": "Мұхтар Әуезов · 22-том",
    "author": "Мұхтар Әуезов",
    "lang": "kk",
    "url": "https://adebiportal.kz/kz/books/view/1055",
    "source": "adebi",
    "category": "auezov",
    "format": "read",
    "id": "digital-15",
    "shelf": "classic"
  },
  {
    "title": "Мұхтар Әуезов · 24-том",
    "author": "Мұхтар Әуезов",
    "lang": "kk",
    "url": "https://adebiportal.kz/kz/books/view/muxtar-auezov-24-tom__1057",
    "source": "adebi",
    "category": "auezov",
    "format": "read",
    "id": "digital-16",
    "shelf": "classic"
  },
  {
    "title": "Мұхтар Әуезов · 25-том",
    "author": "Мұхтар Әуезов",
    "lang": "kk",
    "url": "https://adebiportal.kz/kz/books/view/muxtar-auezov-25-tom__1058",
    "source": "adebi",
    "category": "auezov",
    "format": "read",
    "id": "digital-17",
    "shelf": "classic"
  },
  {
    "title": "Мұхтар Әуезов · 26-том",
    "author": "Мұхтар Әуезов",
    "lang": "kk",
    "url": "https://adebiportal.kz/kz/books/view/muxtar-auezov-26-tom__1059",
    "source": "adebi",
    "category": "auezov",
    "format": "read",
    "id": "digital-18",
    "shelf": "classic"
  },
  {
    "title": "Мұхтар Әуезов · 27-том",
    "author": "Мұхтар Әуезов",
    "lang": "kk",
    "url": "https://adebiportal.kz/kz/books/view/muxtar-auezov-27-tom__1060",
    "source": "adebi",
    "category": "auezov",
    "format": "read",
    "id": "digital-19",
    "shelf": "classic"
  },
  {
    "title": "Мұхтар Әуезов · 28-том",
    "author": "Мұхтар Әуезов",
    "lang": "kk",
    "url": "https://adebiportal.kz/kz/books/view/muxtar-auezov-28-tom__1061",
    "source": "adebi",
    "category": "auezov",
    "format": "read",
    "id": "digital-20",
    "shelf": "classic"
  },
  {
    "title": "Мұхтар Әуезов · 29-том",
    "author": "Мұхтар Әуезов",
    "lang": "kk",
    "url": "https://adebiportal.kz/kz/books/view/muxtar-auezov-29-tom__1062",
    "source": "adebi",
    "category": "auezov",
    "format": "read",
    "id": "digital-21",
    "shelf": "classic"
  },
  {
    "title": "Мұхтар Әуезов · 30-том",
    "author": "Мұхтар Әуезов",
    "lang": "kk",
    "url": "https://adebiportal.kz/kz/books/view/muxtar-auezov-30-tom__1063",
    "source": "adebi",
    "category": "auezov",
    "format": "read",
    "id": "digital-22",
    "shelf": "classic"
  },
  {
    "title": "Мұхтар Әуезов · 32-том",
    "author": "Мұхтар Әуезов",
    "lang": "kk",
    "url": "https://adebiportal.kz/kz/books/view/muxtar-auezov-32-tom__1065",
    "source": "adebi",
    "category": "auezov",
    "format": "read",
    "id": "digital-23",
    "shelf": "classic"
  },
  {
    "title": "Мұхтар Әуезов · 37-том",
    "author": "Мұхтар Әуезов",
    "lang": "kk",
    "url": "https://adebiportal.kz/kz/books/view/muxtar-auezov-37-tom__1070",
    "source": "adebi",
    "category": "auezov",
    "format": "read",
    "id": "digital-24",
    "shelf": "classic"
  },
  {
    "title": "Абай жолы · аудиокітап",
    "author": "Мұхтар Әуезов",
    "lang": "kk",
    "url": "https://adebiportal.kz/kz/audiobooks/view/171",
    "source": "adebi",
    "category": "auezov",
    "format": "audio",
    "id": "digital-25",
    "shelf": "classic"
  },
  {
    "title": "Я – человек-загадка...",
    "author": "Абай Кунанбаев",
    "lang": "ru",
    "url": "https://adebiportal.kz/ru/books/view/62",
    "source": "adebi",
    "category": "kazakh",
    "format": "read",
    "id": "digital-26",
    "shelf": "classic"
  },
  {
    "title": "Ұшқан ұя",
    "author": "Бауыржан Момышұлы",
    "lang": "kk",
    "url": "https://adebiportal.kz/kz/books/view/usqan-uia__830",
    "source": "adebi",
    "category": "kazakh",
    "format": "read",
    "id": "digital-27",
    "shelf": "classic"
  },
  {
    "title": "Шығармалар жинағы · 1 том",
    "author": "Ахмет Байтұрсынұлы",
    "lang": "kk",
    "url": "https://adebiportal.kz/kz/books/view/944",
    "source": "adebi",
    "category": "kazakh",
    "format": "read",
    "id": "digital-28",
    "shelf": "classic"
  },
  {
    "title": "Шығармалар жинағы · 2 том",
    "author": "Ахмет Байтұрсынұлы",
    "lang": "kk",
    "url": "https://adebiportal.kz/kz/books/view/axmet-baitursynulynyn-alty-tomdyq-sygarmalar-zinagynyn-ii-tomy__946",
    "source": "adebi",
    "category": "kazakh",
    "format": "read",
    "id": "digital-29",
    "shelf": "classic"
  },
  {
    "title": "Шығармалар жинағы · 3 том",
    "author": "Ахмет Байтұрсынұлы",
    "lang": "kk",
    "url": "https://adebiportal.kz/kz/books/view/axmet-baitursynulynyn-alty-tomdyq-sygarmalar-zinagynyn-iii-tomy__948",
    "source": "adebi",
    "category": "kazakh",
    "format": "read",
    "id": "digital-30",
    "shelf": "classic"
  },
  {
    "title": "Шығармалар жинағы · 4 том",
    "author": "Ахмет Байтұрсынұлы",
    "lang": "kk",
    "url": "https://adebiportal.kz/kz/books/view/axmet-baitursynulynyn-alty-tomdyq-sygarmalar-zinagynyn-iv-tomy__951",
    "source": "adebi",
    "category": "kazakh",
    "format": "read",
    "id": "digital-31",
    "shelf": "classic"
  },
  {
    "title": "Шығармалар жинағы · 5 том",
    "author": "Ахмет Байтұрсынұлы",
    "lang": "kk",
    "url": "https://adebiportal.kz/kz/books/view/axmet-baitursynulynyn-alty-tomdyq-sygarmalar-zinagynyn-v-tomy__953",
    "source": "adebi",
    "category": "kazakh",
    "format": "read",
    "id": "digital-32",
    "shelf": "classic"
  },
  {
    "title": "Шығармалар жинағы · 6 том",
    "author": "Ахмет Байтұрсынұлы",
    "lang": "kk",
    "url": "https://adebiportal.kz/kz/books/view/axmet-baitursynulynyn-sygarmalar-zinagy-6-tom__954",
    "source": "adebi",
    "category": "kazakh",
    "format": "read",
    "id": "digital-33",
    "shelf": "classic"
  },
  {
    "title": "Мысалдар",
    "author": "Ахмет Байтұрсынұлы",
    "lang": "kk",
    "url": "https://adebiportal.kz/kz/books/view/mysaldar__875",
    "source": "adebi",
    "category": "kazakh",
    "format": "read",
    "id": "digital-34",
    "shelf": "classic"
  },
  {
    "title": "Шығармалары · І том",
    "author": "Мағжан Жұмабаев",
    "lang": "kk",
    "url": "https://adebiportal.kz/kz/books/view/magzhan_zhumabaevtin_shigarmalari_i_tom__640",
    "source": "adebi",
    "category": "kazakh",
    "format": "read",
    "id": "digital-35",
    "shelf": "classic"
  },
  {
    "title": "Шығармалары · ІІ том",
    "author": "Мағжан Жұмабаев",
    "lang": "kk",
    "url": "https://adebiportal.kz/kz/books/view/641",
    "source": "adebi",
    "category": "kazakh",
    "format": "read",
    "id": "digital-36",
    "shelf": "classic"
  },
  {
    "title": "Үш анық",
    "author": "Шәкәрім Құдайбердіұлы",
    "lang": "kk",
    "url": "https://adebiportal.kz/kz/books/view/sakarim-qudaiberdiuly-us-anyq__4091",
    "source": "adebi",
    "category": "kazakh",
    "format": "read",
    "id": "digital-37",
    "shelf": "classic"
  },
  {
    "title": "Міржақып Дулатов шығармалары",
    "author": "Міржақып Дулатұлы",
    "lang": "kk",
    "url": "https://adebiportal.kz/kz/books/view/myrzhakyp-dulatov-shygarmalary__390",
    "source": "adebi",
    "category": "kazakh",
    "format": "read",
    "id": "digital-38",
    "shelf": "classic"
  },
  {
    "title": "Ілияс Жансүгіров шығармалары",
    "author": "Ілияс Жансүгіров",
    "lang": "kk",
    "url": "https://adebiportal.kz/kz/books/view/962",
    "source": "adebi",
    "category": "kazakh",
    "format": "read",
    "id": "digital-39",
    "shelf": "classic"
  },
  {
    "title": "Күнікейдің жазығы",
    "author": "Жүсіпбек Аймауытов",
    "lang": "kk",
    "url": "https://adebiportal.kz/kz/books/view/kunikeidin-zazygy__816",
    "source": "adebi",
    "category": "kazakh",
    "format": "read",
    "id": "digital-40",
    "shelf": "classic"
  },
  {
    "title": "Этнографиялық еңбектер",
    "author": "Ыбырай Алтынсарин",
    "lang": "kk",
    "url": "https://adebiportal.kz/kz/books/view/4002",
    "source": "adebi",
    "category": "kazakh",
    "format": "read",
    "id": "digital-41",
    "shelf": "classic"
  },
  {
    "title": "Қара сөздер · аудио",
    "author": "Абай Құнанбайұлы",
    "lang": "kk",
    "url": "https://adebiportal.kz/kz/multimedia/audio/abai-qara-sozder__214",
    "source": "adebi",
    "category": "kazakh",
    "format": "audio",
    "id": "digital-42",
    "shelf": "classic"
  },
  {
    "title": "Евгений Онегин",
    "author": "Александр Пушкин",
    "lang": "ru",
    "url": "https://ru.wikisource.org/wiki/%D0%95%D0%B2%D0%B3%D0%B5%D0%BD%D0%B8%D0%B9_%D0%9E%D0%BD%D0%B5%D0%B3%D0%B8%D0%BD_(%D0%9F%D1%83%D1%88%D0%BA%D0%B8%D0%BD)",
    "source": "wiki",
    "category": "russian",
    "format": "read",
    "id": "digital-43",
    "shelf": "classic"
  },
  {
    "title": "Руслан и Людмила",
    "author": "Александр Пушкин",
    "lang": "ru",
    "url": "https://ru.wikisource.org/wiki/%D0%A0%D1%83%D1%81%D0%BB%D0%B0%D0%BD_%D0%B8_%D0%9B%D1%8E%D0%B4%D0%BC%D0%B8%D0%BB%D0%B0_(%D0%9F%D1%83%D1%88%D0%BA%D0%B8%D0%BD)",
    "source": "wiki",
    "category": "russian",
    "format": "read",
    "id": "digital-44",
    "shelf": "classic"
  },
  {
    "title": "Кавказский пленник",
    "author": "Александр Пушкин",
    "lang": "ru",
    "url": "https://ru.wikisource.org/wiki/%D0%9A%D0%B0%D0%B2%D0%BA%D0%B0%D0%B7%D1%81%D0%BA%D0%B8%D0%B9_%D0%BF%D0%BB%D0%B5%D0%BD%D0%BD%D0%B8%D0%BA_(%D0%9F%D1%83%D1%88%D0%BA%D0%B8%D0%BD)",
    "source": "wiki",
    "category": "russian",
    "format": "read",
    "id": "digital-45",
    "shelf": "classic"
  },
  {
    "title": "Бахчисарайский фонтан",
    "author": "Александр Пушкин",
    "lang": "ru",
    "url": "https://ru.wikisource.org/wiki/%D0%91%D0%B0%D1%85%D1%87%D0%B8%D1%81%D0%B0%D1%80%D0%B0%D0%B9%D1%81%D0%BA%D0%B8%D0%B9_%D1%84%D0%BE%D0%BD%D1%82%D0%B0%D0%BD_(%D0%9F%D1%83%D1%88%D0%BA%D0%B8%D0%BD)",
    "source": "wiki",
    "category": "russian",
    "format": "read",
    "id": "digital-46",
    "shelf": "classic"
  },
  {
    "title": "Цыганы",
    "author": "Александр Пушкин",
    "lang": "ru",
    "url": "https://ru.wikisource.org/wiki/%D0%A6%D1%8B%D0%B3%D0%B0%D0%BD%D1%8B_(%D0%BF%D0%BE%D1%8D%D0%BC%D0%B0_%E2%80%94_%D0%9F%D1%83%D1%88%D0%BA%D0%B8%D0%BD)",
    "source": "wiki",
    "category": "russian",
    "format": "read",
    "id": "digital-47",
    "shelf": "classic"
  },
  {
    "title": "Полтава",
    "author": "Александр Пушкин",
    "lang": "ru",
    "url": "https://ru.wikisource.org/wiki/%D0%9F%D0%BE%D0%BB%D1%82%D0%B0%D0%B2%D0%B0_(%D0%9F%D1%83%D1%88%D0%BA%D0%B8%D0%BD)",
    "source": "wiki",
    "category": "russian",
    "format": "read",
    "id": "digital-48",
    "shelf": "classic"
  },
  {
    "title": "Медный всадник",
    "author": "Александр Пушкин",
    "lang": "ru",
    "url": "https://ru.wikisource.org/wiki/%D0%9C%D0%B5%D0%B4%D0%BD%D1%8B%D0%B9_%D0%B2%D1%81%D0%B0%D0%B4%D0%BD%D0%B8%D0%BA_(%D0%9F%D1%83%D1%88%D0%BA%D0%B8%D0%BD)",
    "source": "wiki",
    "category": "russian",
    "format": "read",
    "id": "digital-49",
    "shelf": "classic"
  },
  {
    "title": "Борис Годунов",
    "author": "Александр Пушкин",
    "lang": "ru",
    "url": "https://ru.wikisource.org/wiki/%D0%91%D0%BE%D1%80%D0%B8%D1%81_%D0%93%D0%BE%D0%B4%D1%83%D0%BD%D0%BE%D0%B2_(%D0%9F%D1%83%D1%88%D0%BA%D0%B8%D0%BD)",
    "source": "wiki",
    "category": "russian",
    "format": "read",
    "id": "digital-50",
    "shelf": "classic"
  },
  {
    "title": "Маленькие трагедии",
    "author": "Александр Пушкин",
    "lang": "ru",
    "url": "https://ru.wikisource.org/wiki/%D0%9C%D0%B0%D0%BB%D0%B5%D0%BD%D1%8C%D0%BA%D0%B8%D0%B5_%D1%82%D1%80%D0%B0%D0%B3%D0%B5%D0%B4%D0%B8%D0%B8_(%D0%9F%D1%83%D1%88%D0%BA%D0%B8%D0%BD)",
    "source": "wiki",
    "category": "russian",
    "format": "read",
    "id": "digital-51",
    "shelf": "classic"
  },
  {
    "title": "Сказка о попе и о работнике его Балде",
    "author": "Александр Пушкин",
    "lang": "ru",
    "url": "https://ru.wikisource.org/wiki/%D0%A1%D0%BA%D0%B0%D0%B7%D0%BA%D0%B0_%D0%BE_%D0%BF%D0%BE%D0%BF%D0%B5_%D0%B8_%D0%BE_%D1%80%D0%B0%D0%B1%D0%BE%D1%82%D0%BD%D0%B8%D0%BA%D0%B5_%D0%B5%D0%B3%D0%BE_%D0%91%D0%B0%D0%BB%D0%B4%D0%B5_(%D0%9F%D1%83%D1%88%D0%BA%D0%B8%D0%BD)",
    "source": "wiki",
    "category": "russian",
    "format": "read",
    "id": "digital-52",
    "shelf": "children"
  },
  {
    "title": "Сказка о царе Салтане",
    "author": "Александр Пушкин",
    "lang": "ru",
    "url": "https://ru.wikisource.org/wiki/%D0%A1%D0%BA%D0%B0%D0%B7%D0%BA%D0%B0_%D0%BE_%D1%86%D0%B0%D1%80%D0%B5_%D0%A1%D0%B0%D0%BB%D1%82%D0%B0%D0%BD%D0%B5_(%D0%9F%D1%83%D1%88%D0%BA%D0%B8%D0%BD)",
    "source": "wiki",
    "category": "russian",
    "format": "read",
    "id": "digital-53",
    "shelf": "children"
  },
  {
    "title": "Сказка о рыбаке и рыбке",
    "author": "Александр Пушкин",
    "lang": "ru",
    "url": "https://ru.wikisource.org/wiki/%D0%A1%D0%BA%D0%B0%D0%B7%D0%BA%D0%B0_%D0%BE_%D1%80%D1%8B%D0%B1%D0%B0%D0%BA%D0%B5_%D0%B8_%D1%80%D1%8B%D0%B1%D0%BA%D0%B5_(%D0%9F%D1%83%D1%88%D0%BA%D0%B8%D0%BD)",
    "source": "wiki",
    "category": "russian",
    "format": "read",
    "id": "digital-54",
    "shelf": "children"
  },
  {
    "title": "Сказка о мёртвой царевне и о семи богатырях",
    "author": "Александр Пушкин",
    "lang": "ru",
    "url": "https://ru.wikisource.org/wiki/%D0%A1%D0%BA%D0%B0%D0%B7%D0%BA%D0%B0_%D0%BE_%D0%BC%D1%91%D1%80%D1%82%D0%B2%D0%BE%D0%B9_%D1%86%D0%B0%D1%80%D0%B5%D0%B2%D0%BD%D0%B5_%D0%B8_%D0%BE_%D1%81%D0%B5%D0%BC%D0%B8_%D0%B1%D0%BE%D0%B3%D0%B0%D1%82%D1%8B%D1%80%D1%8F%D1%85_(%D0%9F%D1%83%D1%88%D0%BA%D0%B8%D0%BD)",
    "source": "wiki",
    "category": "russian",
    "format": "read",
    "id": "digital-55",
    "shelf": "children"
  },
  {
    "title": "Сказка о золотом петушке",
    "author": "Александр Пушкин",
    "lang": "ru",
    "url": "https://ru.wikisource.org/wiki/%D0%A1%D0%BA%D0%B0%D0%B7%D0%BA%D0%B0_%D0%BE_%D0%B7%D0%BE%D0%BB%D0%BE%D1%82%D0%BE%D0%BC_%D0%BF%D0%B5%D1%82%D1%83%D1%88%D0%BA%D0%B5_(%D0%9F%D1%83%D1%88%D0%BA%D0%B8%D0%BD)",
    "source": "wiki",
    "category": "russian",
    "format": "read",
    "id": "digital-56",
    "shelf": "children"
  },
  {
    "title": "Повести Белкина",
    "author": "Александр Пушкин",
    "lang": "ru",
    "url": "https://ru.wikisource.org/wiki/%D0%9F%D0%BE%D0%B2%D0%B5%D1%81%D1%82%D0%B8_%D0%BF%D0%BE%D0%BA%D0%BE%D0%B9%D0%BD%D0%BE%D0%B3%D0%BE_%D0%98%D0%B2%D0%B0%D0%BD%D0%B0_%D0%9F%D0%B5%D1%82%D1%80%D0%BE%D0%B2%D0%B8%D1%87%D0%B0_%D0%91%D0%B5%D0%BB%D0%BA%D0%B8%D0%BD%D0%B0",
    "source": "wiki",
    "category": "russian",
    "format": "read",
    "id": "digital-57",
    "shelf": "classic"
  },
  {
    "title": "Дубровский",
    "author": "Александр Пушкин",
    "lang": "ru",
    "url": "https://ru.wikisource.org/wiki/%D0%94%D1%83%D0%B1%D1%80%D0%BE%D0%B2%D1%81%D0%BA%D0%B8%D0%B9_(%D0%9F%D1%83%D1%88%D0%BA%D0%B8%D0%BD)",
    "source": "wiki",
    "category": "russian",
    "format": "read",
    "id": "digital-58",
    "shelf": "classic"
  },
  {
    "title": "Пиковая дама",
    "author": "Александр Пушкин",
    "lang": "ru",
    "url": "https://ru.wikisource.org/wiki/%D0%9F%D0%B8%D0%BA%D0%BE%D0%B2%D0%B0%D1%8F_%D0%B4%D0%B0%D0%BC%D0%B0_(%D0%9F%D1%83%D1%88%D0%BA%D0%B8%D0%BD)",
    "source": "wiki",
    "category": "russian",
    "format": "read",
    "id": "digital-59",
    "shelf": "classic"
  },
  {
    "title": "Капитанская дочка",
    "author": "Александр Пушкин",
    "lang": "ru",
    "url": "https://ru.wikisource.org/wiki/%D0%9A%D0%B0%D0%BF%D0%B8%D1%82%D0%B0%D0%BD%D1%81%D0%BA%D0%B0%D1%8F_%D0%B4%D0%BE%D1%87%D0%BA%D0%B0_(%D0%9F%D1%83%D1%88%D0%BA%D0%B8%D0%BD)",
    "source": "wiki",
    "category": "russian",
    "format": "read",
    "id": "digital-60",
    "shelf": "classic"
  },
  {
    "title": "Чайка",
    "author": "Антон Чехов",
    "lang": "ru",
    "url": "https://ru.wikisource.org/wiki/%D0%A7%D0%B0%D0%B9%D0%BA%D0%B0_(%D0%A7%D0%B5%D1%85%D0%BE%D0%B2)",
    "source": "wiki",
    "category": "russian",
    "format": "read",
    "id": "digital-61",
    "shelf": "classic"
  },
  {
    "title": "Дядя Ваня",
    "author": "Антон Чехов",
    "lang": "ru",
    "url": "https://ru.wikisource.org/wiki/%D0%94%D1%8F%D0%B4%D1%8F_%D0%92%D0%B0%D0%BD%D1%8F_(%D0%A7%D0%B5%D1%85%D0%BE%D0%B2)",
    "source": "wiki",
    "category": "russian",
    "format": "read",
    "id": "digital-62",
    "shelf": "classic"
  },
  {
    "title": "Три сестры",
    "author": "Антон Чехов",
    "lang": "ru",
    "url": "https://ru.wikisource.org/wiki/%D0%A2%D1%80%D0%B8_%D1%81%D0%B5%D1%81%D1%82%D1%80%D1%8B_(%D0%A7%D0%B5%D1%85%D0%BE%D0%B2)",
    "source": "wiki",
    "category": "russian",
    "format": "read",
    "id": "digital-63",
    "shelf": "classic"
  },
  {
    "title": "Вишнёвый сад",
    "author": "Антон Чехов",
    "lang": "ru",
    "url": "https://ru.wikisource.org/wiki/%D0%92%D0%B8%D1%88%D0%BD%D1%91%D0%B2%D1%8B%D0%B9_%D1%81%D0%B0%D0%B4_(%D0%A7%D0%B5%D1%85%D0%BE%D0%B2)",
    "source": "wiki",
    "category": "russian",
    "format": "read",
    "id": "digital-64",
    "shelf": "classic"
  },
  {
    "title": "В овраге",
    "author": "Антон Чехов",
    "lang": "ru",
    "url": "https://ru.wikisource.org/wiki/%D0%92_%D0%BE%D0%B2%D1%80%D0%B0%D0%B3%D0%B5_(%D0%A7%D0%B5%D1%85%D0%BE%D0%B2)",
    "source": "wiki",
    "category": "russian",
    "format": "read",
    "id": "digital-65",
    "shelf": "classic"
  },
  {
    "title": "Дуэль",
    "author": "Антон Чехов",
    "lang": "ru",
    "url": "https://ru.wikisource.org/wiki/%D0%94%D1%83%D1%8D%D0%BB%D1%8C_(%D0%A7%D0%B5%D1%85%D0%BE%D0%B2)",
    "source": "wiki",
    "category": "russian",
    "format": "read",
    "id": "digital-66",
    "shelf": "classic"
  },
  {
    "title": "Палата № 6",
    "author": "Антон Чехов",
    "lang": "ru",
    "url": "https://ru.wikisource.org/wiki/%D0%9F%D0%B0%D0%BB%D0%B0%D1%82%D0%B0_%E2%84%96_6_(%D0%A7%D0%B5%D1%85%D0%BE%D0%B2)",
    "source": "wiki",
    "category": "russian",
    "format": "read",
    "id": "digital-67",
    "shelf": "classic"
  },
  {
    "title": "Степь",
    "author": "Антон Чехов",
    "lang": "ru",
    "url": "https://ru.wikisource.org/wiki/%D0%A1%D1%82%D0%B5%D0%BF%D1%8C_(%D0%A7%D0%B5%D1%85%D0%BE%D0%B2)",
    "source": "wiki",
    "category": "russian",
    "format": "read",
    "id": "digital-68",
    "shelf": "classic"
  },
  {
    "title": "Чёрный монах",
    "author": "Антон Чехов",
    "lang": "ru",
    "url": "https://ru.wikisource.org/wiki/%D0%A7%D1%91%D1%80%D0%BD%D1%8B%D0%B9_%D0%BC%D0%BE%D0%BD%D0%B0%D1%85_(%D0%A7%D0%B5%D1%85%D0%BE%D0%B2)",
    "source": "wiki",
    "category": "russian",
    "format": "read",
    "id": "digital-69",
    "shelf": "classic"
  },
  {
    "title": "Белолобый",
    "author": "Антон Чехов",
    "lang": "ru",
    "url": "https://ru.wikisource.org/wiki/%D0%91%D0%B5%D0%BB%D0%BE%D0%BB%D0%BE%D0%B1%D1%8B%D0%B9_(%D0%A7%D0%B5%D1%85%D0%BE%D0%B2)",
    "source": "wiki",
    "category": "russian",
    "format": "read",
    "id": "digital-70",
    "shelf": "children"
  },
  {
    "title": "Ванька",
    "author": "Антон Чехов",
    "lang": "ru",
    "url": "https://ru.wikisource.org/wiki/%D0%92%D0%B0%D0%BD%D1%8C%D0%BA%D0%B0_(%D0%A7%D0%B5%D1%85%D0%BE%D0%B2,_1886)",
    "source": "wiki",
    "category": "russian",
    "format": "read",
    "id": "digital-71",
    "shelf": "children"
  },
  {
    "title": "Война и мир",
    "author": "Лев Толстой",
    "lang": "ru",
    "url": "https://ru.wikisource.org/wiki/%D0%92%D0%BE%D0%B9%D0%BD%D0%B0_%D0%B8_%D0%BC%D0%B8%D1%80_(%D0%A2%D0%BE%D0%BB%D1%81%D1%82%D0%BE%D0%B9)",
    "source": "wiki",
    "category": "russian",
    "format": "read",
    "id": "digital-72",
    "shelf": "classic"
  },
  {
    "title": "Анна Каренина",
    "author": "Лев Толстой",
    "lang": "ru",
    "url": "https://ru.wikisource.org/wiki/%D0%90%D0%BD%D0%BD%D0%B0_%D0%9A%D0%B0%D1%80%D0%B5%D0%BD%D0%B8%D0%BD%D0%B0_(%D0%A2%D0%BE%D0%BB%D1%81%D1%82%D0%BE%D0%B9)",
    "source": "wiki",
    "category": "russian",
    "format": "read",
    "id": "digital-73",
    "shelf": "classic"
  },
  {
    "title": "Воскресение",
    "author": "Лев Толстой",
    "lang": "ru",
    "url": "https://ru.wikisource.org/wiki/%D0%92%D0%BE%D1%81%D0%BA%D1%80%D0%B5%D1%81%D0%B5%D0%BD%D0%B8%D0%B5_(%D0%A2%D0%BE%D0%BB%D1%81%D1%82%D0%BE%D0%B9)",
    "source": "wiki",
    "category": "russian",
    "format": "read",
    "id": "digital-74",
    "shelf": "classic"
  },
  {
    "title": "Женитьба",
    "author": "Николай Гоголь",
    "lang": "ru",
    "url": "https://ru.wikisource.org/wiki/%D0%96%D0%B5%D0%BD%D0%B8%D1%82%D1%8C%D0%B1%D0%B0_(%D0%93%D0%BE%D0%B3%D0%BE%D0%BB%D1%8C)",
    "source": "wiki",
    "category": "russian",
    "format": "read",
    "id": "digital-75",
    "shelf": "classic"
  },
  {
    "title": "Ревизор",
    "author": "Николай Гоголь",
    "lang": "ru",
    "url": "https://ru.wikisource.org/wiki/%D0%A0%D0%B5%D0%B2%D0%B8%D0%B7%D0%BE%D1%80_(%D0%93%D0%BE%D0%B3%D0%BE%D0%BB%D1%8C)",
    "source": "wiki",
    "category": "russian",
    "format": "read",
    "id": "digital-76",
    "shelf": "classic"
  },
  {
    "title": "Мёртвые души",
    "author": "Николай Гоголь",
    "lang": "ru",
    "url": "https://ru.wikisource.org/wiki/%D0%9C%D1%91%D1%80%D1%82%D0%B2%D1%8B%D0%B5_%D0%B4%D1%83%D1%88%D0%B8_(%D0%93%D0%BE%D0%B3%D0%BE%D0%BB%D1%8C)",
    "source": "wiki",
    "category": "russian",
    "format": "read",
    "id": "digital-77",
    "shelf": "classic"
  },
  {
    "title": "Муму",
    "author": "Иван Тургенев",
    "lang": "ru",
    "url": "https://ru.wikisource.org/wiki/%D0%9C%D1%83%D0%BC%D1%83_(%D0%A2%D1%83%D1%80%D0%B3%D0%B5%D0%BD%D0%B5%D0%B2)",
    "source": "wiki",
    "category": "russian",
    "format": "read",
    "id": "digital-78",
    "shelf": "classic"
  },
  {
    "title": "Накануне",
    "author": "Иван Тургенев",
    "lang": "ru",
    "url": "https://ru.wikisource.org/wiki/%D0%9D%D0%B0%D0%BA%D0%B0%D0%BD%D1%83%D0%BD%D0%B5_(%D0%A2%D1%83%D1%80%D0%B3%D0%B5%D0%BD%D0%B5%D0%B2)",
    "source": "wiki",
    "category": "russian",
    "format": "read",
    "id": "digital-79",
    "shelf": "classic"
  },
  {
    "title": "Отцы и дети",
    "author": "Иван Тургенев",
    "lang": "ru",
    "url": "https://ru.wikisource.org/wiki/%D0%9E%D1%82%D1%86%D1%8B_%D0%B8_%D0%B4%D0%B5%D1%82%D0%B8_(%D0%A2%D1%83%D1%80%D0%B3%D0%B5%D0%BD%D0%B5%D0%B2)",
    "source": "wiki",
    "category": "russian",
    "format": "read",
    "id": "digital-80",
    "shelf": "classic"
  },
  {
    "title": "Первая любовь",
    "author": "Иван Тургенев",
    "lang": "ru",
    "url": "https://ru.wikisource.org/wiki/%D0%9F%D0%B5%D1%80%D0%B2%D0%B0%D1%8F_%D0%BB%D1%8E%D0%B1%D0%BE%D0%B2%D1%8C_(%D0%A2%D1%83%D1%80%D0%B3%D0%B5%D0%BD%D0%B5%D0%B2)",
    "source": "wiki",
    "category": "russian",
    "format": "read",
    "id": "digital-81",
    "shelf": "classic"
  },
  {
    "title": "Pride and Prejudice",
    "author": "Jane Austen",
    "lang": "en",
    "url": "https://www.gutenberg.org/ebooks/1342",
    "source": "gutenberg",
    "category": "world",
    "format": "read",
    "id": "digital-82",
    "shelf": "classic"
  },
  {
    "title": "Alice's Adventures in Wonderland",
    "author": "Lewis Carroll",
    "lang": "en",
    "url": "https://www.gutenberg.org/ebooks/11",
    "source": "gutenberg",
    "category": "world",
    "format": "read",
    "id": "digital-83",
    "shelf": "children"
  },
  {
    "title": "Moby Dick",
    "author": "Herman Melville",
    "lang": "en",
    "url": "https://www.gutenberg.org/ebooks/2701",
    "source": "gutenberg",
    "category": "world",
    "format": "read",
    "id": "digital-84",
    "shelf": "classic"
  },
  {
    "title": "A Christmas Carol",
    "author": "Charles Dickens",
    "lang": "en",
    "url": "https://www.gutenberg.org/ebooks/46",
    "source": "gutenberg",
    "category": "world",
    "format": "read",
    "id": "digital-85",
    "shelf": "classic"
  },
  {
    "title": "The Adventures of Sherlock Holmes",
    "author": "Arthur Conan Doyle",
    "lang": "en",
    "url": "https://www.gutenberg.org/ebooks/1661",
    "source": "gutenberg",
    "category": "world",
    "format": "read",
    "id": "digital-86",
    "shelf": "adventure"
  },
  {
    "title": "Frankenstein",
    "author": "Mary Shelley",
    "lang": "en",
    "url": "https://www.gutenberg.org/ebooks/84",
    "source": "gutenberg",
    "category": "world",
    "format": "read",
    "id": "digital-87",
    "shelf": "classic"
  },
  {
    "title": "The Count of Monte Cristo",
    "author": "Alexandre Dumas, Auguste Maquet",
    "lang": "en",
    "url": "https://www.gutenberg.org/ebooks/1184",
    "source": "gutenberg",
    "category": "world",
    "format": "read",
    "id": "digital-88",
    "shelf": "classic"
  },
  {
    "title": "The Wonderful Wizard of Oz",
    "author": "L. Frank Baum",
    "lang": "en",
    "url": "https://www.gutenberg.org/ebooks/55",
    "source": "gutenberg",
    "category": "world",
    "format": "read",
    "id": "digital-89",
    "shelf": "children"
  },
  {
    "title": "Les Misérables",
    "author": "Victor Hugo",
    "lang": "en",
    "url": "https://www.gutenberg.org/ebooks/135",
    "source": "gutenberg",
    "category": "world",
    "format": "read",
    "id": "digital-90",
    "shelf": "classic"
  },
  {
    "title": "The War of the Worlds",
    "author": "H. G. Wells",
    "lang": "en",
    "url": "https://www.gutenberg.org/ebooks/36",
    "source": "gutenberg",
    "category": "world",
    "format": "read",
    "id": "digital-91",
    "shelf": "adventure"
  },
  {
    "title": "A Tale of Two Cities",
    "author": "Charles Dickens",
    "lang": "en",
    "url": "https://www.gutenberg.org/ebooks/98",
    "source": "gutenberg",
    "category": "world",
    "format": "read",
    "id": "digital-92",
    "shelf": "classic"
  },
  {
    "title": "Anne of Green Gables",
    "author": "L. M. Montgomery",
    "lang": "en",
    "url": "https://www.gutenberg.org/ebooks/45",
    "source": "gutenberg",
    "category": "world",
    "format": "read",
    "id": "digital-93",
    "shelf": "classic"
  },
  {
    "title": "The Gift of the Magi",
    "author": "O. Henry",
    "lang": "en",
    "url": "https://www.gutenberg.org/ebooks/7256",
    "source": "gutenberg",
    "category": "world",
    "format": "read",
    "id": "digital-94",
    "shelf": "classic"
  },
  {
    "title": "The Three Musketeers",
    "author": "Alexandre Dumas, Auguste Maquet",
    "lang": "en",
    "url": "https://www.gutenberg.org/ebooks/1257",
    "source": "gutenberg",
    "category": "world",
    "format": "read",
    "id": "digital-95",
    "shelf": "adventure"
  },
  {
    "title": "Gulliver's Travels",
    "author": "Jonathan Swift",
    "lang": "en",
    "url": "https://www.gutenberg.org/ebooks/829",
    "source": "gutenberg",
    "category": "world",
    "format": "read",
    "id": "digital-96",
    "shelf": "adventure"
  },
  {
    "title": "The Jungle Book",
    "author": "Rudyard Kipling",
    "lang": "en",
    "url": "https://www.gutenberg.org/ebooks/236",
    "source": "gutenberg",
    "category": "world",
    "format": "read",
    "id": "digital-97",
    "shelf": "adventure"
  },
  {
    "title": "Twenty Thousand Leagues under the Sea",
    "author": "Jules Verne",
    "lang": "en",
    "url": "https://www.gutenberg.org/ebooks/164",
    "source": "gutenberg",
    "category": "world",
    "format": "read",
    "id": "digital-98",
    "shelf": "adventure"
  },
  {
    "title": "The Princess and the Goblin",
    "author": "George MacDonald",
    "lang": "en",
    "url": "https://www.gutenberg.org/ebooks/708",
    "source": "gutenberg",
    "category": "world",
    "format": "read",
    "id": "digital-99",
    "shelf": "children"
  },
  {
    "title": "Five Children and It",
    "author": "E. Nesbit",
    "lang": "en",
    "url": "https://www.gutenberg.org/ebooks/778",
    "source": "gutenberg",
    "category": "world",
    "format": "read",
    "id": "digital-100",
    "shelf": "children"
  },
  {
    "title": "A Little Princess",
    "author": "Frances Hodgson Burnett",
    "lang": "en",
    "url": "https://www.gutenberg.org/ebooks/146",
    "source": "gutenberg",
    "category": "world",
    "format": "read",
    "id": "digital-101",
    "shelf": "children"
  },
  {
    "title": "Treasure Island",
    "author": "Robert Louis Stevenson",
    "lang": "en",
    "url": "https://www.gutenberg.org/ebooks/120",
    "source": "gutenberg",
    "category": "world",
    "format": "read",
    "id": "digital-102",
    "shelf": "adventure"
  }
];
const KEY='auezov-digital-favorites-v1',PAGE=16;
let filter={q:'',lang:'',category:'',shelf:'',format:'',fav:false,page:1},currentLang='ru';
const T=(ru,kk)=>currentLang==='kk'?kk:ru;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const labels=()=>({lang:{kk:T('Казахский','Қазақша'),ru:T('Русский','Орысша'),en:T('Английский','Ағылшынша')},category:{auezov:T('Мир Ауэзова','Әуезов әлемі'),kazakh:T('Казахская литература','Қазақ әдебиеті'),russian:T('Русская классика','Орыс классикасы'),world:T('Мировая литература','Әлем әдебиеті')},shelf:{classic:T('Классика','Классика'),children:T('Для детей','Балаларға'),adventure:T('Приключения','Шытырман оқиғалар')},format:{read:T('Книги и тома','Кітаптар мен томдар'),audio:T('Аудиоматериалы','Аудиоматериалдар')},source:{adebi:'Әдебиет порталы',wiki:T('Викитека','Уикикітапхана'),gutenberg:'Project Gutenberg'}});
function favs(){try{const l=JSON.parse(localStorage.getItem(KEY)||'[]');return Array.isArray(l)?l.filter(x=>typeof x==='string'):[]}catch{return []}}
function saveFav(ids){try{localStorage.setItem(KEY,JSON.stringify(ids));return true}catch{return false}}
function normalize(s){return String(s).normalize('NFKC').toLowerCase().replace(/ё/g,'е').trim()}
function filtered(f=filter,ids=favs()){return books.filter(b=>(!f.q||normalize(b.title+' '+b.author).includes(normalize(f.q)))&&(!f.lang||b.lang===f.lang)&&(!f.category||b.category===f.category)&&(!f.shelf||b.shelf===f.shelf)&&(!f.format||b.format===f.format)&&(!f.fav||ids.includes(b.id)))}
const opt=(obj,v,all)=>'<option value="">'+esc(all)+'</option>'+Object.entries(obj).map(([k,name])=>'<option value="'+k+'"'+(v===k?' selected':'')+'>'+esc(name)+'</option>').join('');
function card(b,ids){const l=labels(),on=ids.includes(b.id);return '<article class="digital-card"><div class="digital-cover-stage"><div class="digital-cover digital-'+esc(b.category)+(['digital-1','digital-27','digital-42','digital-60','digital-43','digital-102'].includes(b.id)?' heritage-illustrated v11-'+esc(b.id):'')+'"><span class="digital-cover-author">'+esc(b.author)+'</span><strong>'+esc(b.title)+'</strong><span class="digital-cover-mark" aria-hidden="true">'+(b.format==='audio'?'♪':'✦')+'</span><small>'+esc(l.lang[b.lang])+'</small><button type="button" class="digital-fav" data-digital-fav="'+b.id+'" aria-pressed="'+on+'" aria-label="'+esc(on?T('Удалить из избранного','Таңдаулыдан алып тастау'):T('В избранное','Таңдаулыға қосу'))+'">'+(on?'♥':'♡')+'</button></div></div><div class="digital-card-body"><div class="digital-meta">'+esc(l.category[b.category])+' · '+esc(l.lang[b.lang])+'</div><h3>'+esc(b.title)+'</h3><p>'+esc(b.author)+'</p><span class="digital-source">'+esc(l.source[b.source])+'</span><div class="digital-actions"><a class="primary" target="_blank" rel="noopener noreferrer" href="'+esc(b.url)+'">'+(b.format==='audio'?T('Слушать','Тыңдау'):T('Читать онлайн','Онлайн оқу'))+' ↗</a><button type="button" class="secondary" data-action="digitalDiary" data-id="'+b.id+'">'+T('В дневник','Күнделікке')+'</button></div></div></article>'}
function results(){const list=filtered(),ids=favs(),max=Math.max(1,Math.ceil(list.length/PAGE));filter.page=Math.max(1,Math.min(max,filter.page));const start=(filter.page-1)*PAGE;return '<div class="digital-results-head"><span role="status">'+T('Найдено: ','Табылды: ')+list.length+'</span><span>'+T('Страница ','Бет ')+filter.page+' / '+max+'</span></div>'+(list.length?'<div class="digital-grid">'+list.slice(start,start+PAGE).map(b=>card(b,ids)).join('')+'</div>':'<div class="digital-empty">'+T('Ничего не найдено. Попробуйте изменить запрос или фильтры.','Ештеңе табылмады. Сұрауды немесе сүзгілерді өзгертіп көріңіз.')+'</div>')+'<div class="digital-pages"><button type="button" class="secondary" data-digital-page="-1" '+(filter.page===1?'disabled':'')+'>'+T('← Назад','← Артқа')+'</button><span>'+filter.page+' / '+max+'</span><button type="button" class="secondary" data-digital-page="1" '+(filter.page===max?'disabled':'')+'>'+T('Далее →','Келесі →')+'</button></div>'}
function render(lang){currentLang=lang;const l=labels();return '<section class="digital-library"><div class="digital-hero"><div><h1>'+T('Электронная библиотека','Электрондық кітапхана')+'</h1><p>'+T('Казахская, русская и мировая литература — книги и аудиоматериалы из открытых библиотек.','Қазақ, орыс және әлем әдебиеті — ашық кітапханалардағы кітаптар мен аудиоматериалдар.')+'</p><div class="digital-hero-actions"><button class="primary" type="button" data-digital-category="auezov">'+T('Произведения Ауэзова','Әуезов шығармалары')+'</button><button class="secondary" type="button" data-digital-format="audio">'+T('Аудиокниги','Аудиокітаптар')+'</button></div></div><div class="digital-hero-art" aria-hidden="true"><div></div><div></div><div></div><div></div><div></div></div></div><div class="digital-stats"><div><strong>'+books.filter(b=>b.format==='read').length+'</strong><span>'+T('Книг и томов','Кітаптар мен томдар')+'</span></div><div><strong>'+books.filter(b=>b.lang==='kk').length+'</strong><span>'+T('На казахском','Қазақ тілінде')+'</span></div><div><strong>'+books.filter(b=>b.format==='audio').length+'</strong><span>'+T('Аудиоматериала','Аудиоматериал')+'</span></div></div><p class="digital-note">'+T('Чтение и прослушивание открываются на сайтах-источниках. Электронная коллекция не входит в количественный учёт школьного фонда.','Оқу және тыңдау дереккөз сайттарында ашылады. Электрондық топтама мектеп қорының сандық есебіне кірмейді.')+'</p><div class="digital-filters"><label class="digital-search">'+T('Поиск по названию и автору','Атауы мен авторы бойынша іздеу')+'<input id="digitalQ" type="search" placeholder="'+T('Например, Абай, Пушкин…','Мысалы, Абай, Пушкин…')+'" value="'+esc(filter.q)+'"></label><label>'+T('Язык','Тіл')+'<select id="digitalLang">'+opt(l.lang,filter.lang,T('Все языки','Барлық тілдер'))+'</select></label><label>'+T('Коллекция','Топтама')+'<select id="digitalCategory">'+opt(l.category,filter.category,T('Все коллекции','Барлық топтамалар'))+'</select></label><label>'+T('Подборка','Жинақ')+'<select id="digitalShelf">'+opt(l.shelf,filter.shelf,T('Все подборки','Барлық жинақтар'))+'</select></label><label>'+T('Формат','Пішім')+'<select id="digitalFormat">'+opt(l.format,filter.format,T('Все форматы','Барлық пішімдер'))+'</select></label><div class="digital-filter-actions"><label class="digital-check"><input id="digitalFavOnly" type="checkbox" '+(filter.fav?'checked':'')+'>'+T('Только избранное','Тек таңдаулы')+'</label><button type="button" class="secondary" data-digital-reset>'+T('Сбросить','Тазарту')+'</button></div></div><div id="digitalResults">'+results()+'</div><details class="digital-own"><summary>'+T('Открыть свой PDF на этом устройстве','Осы құрылғыдағы PDF файлын ашу')+'</summary><p>'+T('Выберите PDF, который вы вправе использовать. Файл откроется в браузере и не будет загружен на сервер или добавлен в общий каталог.','Пайдалану құқығыңыз бар PDF файлын таңдаңыз. Ол браузерде ашылады, серверге жүктелмейді және ортақ каталогқа қосылмайды.')+'</p><input type="file" id="digitalPdf" accept="application/pdf,.pdf" aria-label="PDF"><a class="secondary" id="digitalPdfLink" hidden target="_blank" rel="noopener">'+T('Открыть PDF','PDF ашу')+' ↗</a><p id="digitalFileStatus" role="status"></p></details><div class="digital-sources"><h2>'+T('Источники и дополнительные каталоги','Дереккөздер және қосымша каталогтар')+'</h2><a href="https://adebiportal.kz/" target="_blank" rel="noopener noreferrer">Әдебиет порталы ↗</a><a href="https://ru.wikisource.org/" target="_blank" rel="noopener noreferrer">'+T('Викитека','Уикикітапхана')+' ↗</a><a href="https://www.gutenberg.org/" target="_blank" rel="noopener noreferrer">Project Gutenberg ↗</a><a href="https://kazneb.kz/" target="_blank" rel="noopener noreferrer">'+T('КазНЭБ','ҚазҰЭК')+' ↗</a><a href="https://openlibrary.org/" target="_blank" rel="noopener noreferrer">Open Library ↗</a><p>'+T('Избранное и дневник сохраняются в этом браузере. Обложки в каталоге оформлены как условные книжные карточки.','Таңдаулы кітаптар мен күнделік осы браузерде сақталады. Мұқабалар шартты кітап карточкалары түрінде безендірілген.')+'</p></div></section>'}
let fileUrl='';
function bind(){const root=document.querySelector('.digital-library');if(!root)return;
const refresh=()=>{document.getElementById('digitalResults').innerHTML=results()};
const sync=()=>{['Lang','Category','Shelf','Format'].forEach(k=>document.getElementById('digital'+k).value=filter[k.toLowerCase()]);document.getElementById('digitalQ').value=filter.q;document.getElementById('digitalFavOnly').checked=filter.fav;refresh()};
root.addEventListener('input',e=>{if(e.target.id==='digitalQ'){filter.q=e.target.value;filter.page=1;refresh()}});
root.addEventListener('change',e=>{const map={digitalLang:'lang',digitalCategory:'category',digitalShelf:'shelf',digitalFormat:'format',digitalFavOnly:'fav'};if(map[e.target.id]){let k=map[e.target.id];filter[k]=k==='fav'?e.target.checked:e.target.value;filter.page=1;refresh()}if(e.target.id==='digitalPdf'){const f=e.target.files?.[0],link=document.getElementById('digitalPdfLink'),status=document.getElementById('digitalFileStatus');if(fileUrl)URL.revokeObjectURL(fileUrl);fileUrl='';link.hidden=true;link.removeAttribute('href');if(!f)return;if(f.type!=='application/pdf'&&!f.name.toLowerCase().endsWith('.pdf')){status.textContent=T('Выберите PDF','PDF таңдаңыз');return}fileUrl=URL.createObjectURL(f);link.href=fileUrl;link.hidden=false;status.textContent=f.name}});
root.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const d=b.dataset;if(d.digitalFav){const ids=favs(),on=ids.includes(d.digitalFav);if(!saveFav(on?ids.filter(x=>x!==d.digitalFav):[...ids,d.digitalFav])){alert(T('Не удалось сохранить избранное','Таңдаулыны сақтау мүмкін болмады'));return}refresh();const same=Array.from(root.querySelectorAll('[data-digital-fav]')).find(x=>x.dataset.digitalFav===d.digitalFav);same?.focus({preventScroll:true});return}if(d.digitalPage){filter.page+=Number(d.digitalPage);refresh();root.querySelector('.digital-results-head')?.scrollIntoView({block:'start'});return}if('digitalReset' in d){filter={q:'',lang:'',category:'',shelf:'',format:'',fav:false,page:1};sync();return}if(d.digitalCategory||d.digitalFormat){filter={q:'',lang:'',category:d.digitalCategory||'',shelf:'',format:d.digitalFormat||'',fav:false,page:1};sync();root.querySelector('.digital-filters').scrollIntoView({block:'start'})}});
}
window.DigitalLibrary={render,bind,isFavorite:id=>favs().includes(id),toggleFavorite:id=>{if(!books.some(b=>b.id===id))return false;const ids=favs();return saveFav(ids.includes(id)?ids.filter(x=>x!==id):[...ids,id])},find:id=>books.find(b=>b.id===id),favoriteBooks:()=>books.filter(b=>favs().includes(b.id)),count:books.length,filter:(f,ids=[])=>filtered(f,ids)};
})();
