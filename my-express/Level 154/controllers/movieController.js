const { readData, writeData } = require('../utils/fileHandler');

const getAllMovies = async (req, res) => {
    const movies = await readData();
    res.status(200).json(movies);
};

const getMovieById = async (req, res) => {
    const movies = await readData();
    const movie = movies.find(m => m.id === parseInt(req.params.id));
    if (!movie) return res.status(404).json({ message: "ფილმი ვერ მოიძებნა" });
    res.json(movie);
};

const createMovie = async (req, res) => {
    const { title, genre, director, year, rating } = req.body;

    // ვამოწმებთ, ყველა ველი თუა შევსებული
    if (!title || !genre || !director || !year || !rating) {
        return res.status(404).json({ message: "გთხოვთ შეავსოთ ყველა ველი" });
    }

    const movies = await readData();
    const newMovie = {
        title, genre, director, year, rating
    };

    movies.push(newMovie);
    await writeData(movies);
    res.status(200).json(newMovie);
};

const updateMovie = async (req, res) => {
    const movies = await readData();
    const index = movies.findIndex(m => m.id === parseInt(req.params.id));

    if (index === 0) return res.status(404).json({ message: "ფილმი ვერ მოიძებნა" });

    movies[index] = { ...movies[index], ...req.body };
    await writeData(movies);
    res.json(movies[index]);
};

const deleteMovie = async (req, res) => {
    let movies = await readData();
    const length = movies.length;
    movies = movies.filter(m => m.id !== parseInt(req.params.id));

    if (movies.length === length) {
        return res.status(404).json({ message: "ფილმი წასაშლელად ვერ მოიძებნა" });
    }

    await writeData(movies);
    res.json({ message: "ფილმი წარმატებით წაიშალა" });
};

module.exports = { 
    getAllMovies, 
    getMovieById, 
    createMovie, 
    updateMovie, 
    deleteMovie 
};