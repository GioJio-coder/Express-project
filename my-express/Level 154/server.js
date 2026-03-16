const express = require('express');
const morgan = require("morgan");
const movieRoutes = require('./routes/movieRoutes'); // როუტების ფაილი

const app = express(); // ჯერ ვქმნით app-ს
const PORT = 3000;

app.use(morgan("dev"));

// მხოლოდ ამის შემდეგ ვიყენებთ app, JSON-ის წაკითხვის მხარდაჭერისთვის.
app.use(express.json()); 

// მთავარი როუტების დაკავშირება
app.use('/api/movies', movieRoutes);

app.get('/', (req, res) => {
    res.send('კეთილი იყოს თქვენი მობრძანება Movie API-ში!');
});

// სერვერის გაშვება
app.listen(PORT, () => {
    console.log(`სერვერი ჩაირთო პორტზე: http://localhost:${PORT}`);
});