// Извиняюсь но здесь в основном будет фильмы а не сериалы

const movies = [
  {
    "title": "Breaking Bad",
    "year": 2008,
    "genre": "Crime",
    "rating": 9.5,
    "seasons": 5,
    "duration": 47,
    "finished": true,
    "actors": ["Bryan Cranston", "Aaron Paul"],
    "country": "USA"
  },
  {
    "title": "Harry Potter and the Prisoner of Azkaban",
    "year": 2004,
    "genre": "Fantasy",
    "rating": 7.9,
    "seasons": 1,
    "duration": 142,
    "finished": true,
    "actors": ["Daniel Radcliffe", "Emma Watson", "Rupert Grint"],
    "country": "UK"
  },
  {
    "title": "Fight Club",
    "year": 1999,
    "genre": "Drama",
    "rating": 8.8,
    "seasons": 1,
    "duration": 139,
    "finished": true,
    "actors": ["Brad Pitt", "Edward Norton"],
    "country": "USA"
  },
  {
    "title": "Inception",
    "year": 2010,
    "genre": "Sci-Fi",
    "rating": 8.8,
    "seasons": 1,
    "duration": 148,
    "finished": true,
    "actors": ["Leonardo DiCaprio", "Joseph Gordon-Levitt", "Elliot Page"],
    "country": "UK"
  },
  {
    "title": "Interstellar",
    "year": 2014,
    "genre": "Sci-Fi",
    "rating": 8.6,
    "seasons": 1,
    "duration": 169,
    "finished": true,
    "actors": ["Matthew McConaughey", "Anne Hathaway", "Jessica Chastain"],
    "country": "USA"
  },
  {
    "title": "Stranger Things",
    "year": 2016,
    "genre": "Sci-Fi",
    "rating": 8.8,
    "seasons": 5,
    "duration": 50,
    "finished": false,
    "actors": ["Millie Bobby Brown", "David Harbour", "Finn Wolfhard"],
    "country": "USA"
  },
  {
    "title": "The Prestige",
    "year": 2006,
    "genre": "Mystery",
    "rating": 8.5,
    "seasons": 1,
    "duration": 130,
    "finished": true,
    "actors": ["Christian Bale", "Hugh Jackman", "Scarlett Johansson"],
    "country": "USA"
  },
  {
    "title": "Green Book",
    "year": 2018,
    "genre": "Drama",
    "rating": 8.2,
    "seasons": 1,
    "duration": 130,
    "finished": true,
    "actors": ["Viggo Mortensen", "Mahershala Ali"],
    "country": "USA"
  },
  {
    "title": "Hacksaw Ridge",
    "year": 2016,
    "genre": "War / Drama",
    "rating": 8.1,
    "seasons": 1,
    "duration": 139,
    "finished": true,
    "actors": ["Andrew Garfield", "Sam Worthington", "Hugo Weaving"],
    "country": "USA"
  },
  {
    "title": "The Social Network",
    "year": 2010,
    "genre": "Biography / Drama",
    "rating": 7.8,
    "seasons": 1,
    "duration": 120,
    "finished": true,
    "actors": ["Jesse Eisenberg", "Andrew Garfield", "Justin Timberlake"],
    "country": "USA"
  }
]

console.log(
    movies.map((el) => {
        return `${el.title} rating-${el.rating}`;
    })
);//Рейтинг

console.log(
    movies.map((el) => {
        return `${el.title} (${el.year}) - ${el.seasons}сезонов`;
    })
);//Новый массив

console.log(
    movies.filter((el) => {
        return el.finished === false;
    })
);//Незаконченные сериалы

console.log(
    movies.filter((el) => {
        return el.seasons >= 5;
    })
);//Сезон более 5ти

console.log(
    movies.find((el) => {
        return el.seasons >= 5;
    })
);//Первый найденный Сезон более 5ти

console.log(
    movies.some((el) => {
        return el.rating > 9;
    })
);//Рейтинг больше 9

console.log(
    movies.some((el) => {
        return el.yaer > 2000;
    })
);//Выущен после 2000

console.log(
    movies.reduce((prev, el) => {
        return prev + el.rating;
    }, 0)/ movies.length
);//Средняя оценка всех фильмов/сериалов

console.log(
    movies.sort((prev, el) => {
        return el.rating - prev.rating ;
    })
);//Рейтинг сериалов от большего к меньшему

















