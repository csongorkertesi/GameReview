import * as fs from 'fs';

const ratings = 'jatekok.csv';

const output = 'public/ratings.json';

export interface Game {
    name: string,
    rating: number
}

let games: Game[] = [];
const lines = fs.readFileSync(ratings, 'utf-8').split('\n');
lines.shift();

for (const line of lines) {
    const [name, rating] = line.split(',');
    if (name && rating) {
        games.push({ name: name.trim(), rating: parseFloat(rating.trim()) });
    }
}

games.sort((a, b) => b.rating - a.rating);

const full = {'averageRating': (games.reduce((sum, game) => sum + game.rating, 0) / games.length), 'games': games};

fs.writeFileSync(output, JSON.stringify(full, null, 2));

