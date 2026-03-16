# Movie Collection REST API 🎬

ეს არის პროექტი, რომელიც შექმნილია Node.js-ისა და Express-ის გამოყენებით. API მართავს ფილმების კოლექციას და მონაცემთა ბაზის ნაცვლად იყენებს ლოკალურ JSON ფაილს.

## პროექტის თემა
პროექტის თემაა **ფილმების ბიბლიოთეკა**. თითოეული ფილმი შეიცავს შემდეგ ინფორმაციას:
* `id` - უნიკალური იდენტიფიკატორი
* `title` - ფილმის დასახელება
* `genre` - ჟანრი
* `director` - რეჟისორი
* `year` - გამოშვების წელი
* `rating` - რეიტინგი

## API 

| მეთოდი | აღწერა |
| :--- | :--- | :--- |
| GET | `/api/movies` | ყველა ფილმის ნახვა |
| POST | `/api/movies` | ახალი ფილმის დამატება |
| PUT | `/api/movies/:id` | ფილმის ინფორმაციის განახლება |
| DELETE | `/api/movies/:id` | ფილმის წაშლა |

## მოთხოვნის მაგალითი (POST)
**URL:** `http://localhost:3000/api/movies`  
**Body (JSON):**
```json
{
  "title": "Better Call Saul",
  "genre": "crime",
  "director": "Vince Gilligan",
  "year": 2003,
  "rating": 9.3
},
{
  "title": "The Dark Knight",
  "genre": "Action",
  "director": "Christopher Nolan",
  "year": 2008,
  "rating": 9.0
}