"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var fs = require("fs");
var ratings = '../játékok 1.csv';
var output = '../public/ratings.json';
var games = [];
var lines = fs.readFileSync(ratings, 'utf-8').split('\n');
for (var _i = 0, lines_1 = lines; _i < lines_1.length; _i++) {
    var line = lines_1[_i];
    var _a = line.split(','), name_1 = _a[0], rating = _a[1];
    if (name_1 && rating) {
        games.push({ name: name_1.trim(), rating: parseFloat(rating.trim()) });
    }
}
games.sort(function (a, b) { return b.rating - a.rating; });
fs.writeFileSync(output, JSON.stringify(games, null, 2));
