const fs = require('fs').promises; // ვიყენებთ fs-ის პრომისებს ასინქრონული მუშაობისთვის
const path = require('path');

const filePath = path.join(__dirname, '../data/movies.json'); // dirname  მიმდინარე ფოლდერის გზა, სადაც ეს ფაილია რათა მივიღოთ სწორი გზა movies.json ფაილამდე

const readData = async () => {
    try {
        const data = await fs.readFile(filePath, 'utf8');
        return JSON.parse(data); // ტექსტს ვაქცევთ JS ობიექტად
    } catch (error) {
        return [];
    }
};

const writeData = async (data) => {
    try {
        await fs.writeFile(filePath, JSON.stringify(data), 'utf8');
    } catch (error) {
        console.error("ფაილში ჩაწერის შეცდომა:", error);
    }
};

module.exports = { readData, writeData };