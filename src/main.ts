import ratingsjson from '../public/ratings.json' assert { type: 'json' };

interface Game {
    name: string,
    rating: number
}

const ratings = ratingsjson as { averageRating: number, games: Game[] };

document.querySelector('#averageRating')!.textContent += ratings.averageRating.toFixed(2);

const gamecardTemplate = document.querySelector<HTMLTemplateElement>('#gamecard')!;
const gamesContainer = document.querySelector('#reviewsContainer')!;

const toStars = (rating: number) => {
    const count = Math.round(rating);
    return '⭐'.repeat(count);
}


for (const game of ratings.games) {
    const gamecard = gamecardTemplate.content.cloneNode(true) as HTMLElement;
    (gamecard.querySelector('.gameName') as HTMLElement).textContent = game.name;
    (gamecard.querySelector('.gameRating') as HTMLElement).textContent = toStars(game.rating);
    if (game.rating < 4) {
        (gamecard.querySelector('.card') as HTMLElement).classList.add('badgame');
    } else if (game.rating >= 4.8) {
        (gamecard.querySelector('.card') as HTMLElement).classList.add('goodgame');
    }
    gamesContainer.appendChild(gamecard);
}
