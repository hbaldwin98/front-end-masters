export default {
    draw,
    highlight
};

let diagonals = [];
let highlighted = [];
let tileDiagonals = new Map();

const NUM_ROWS = 8;
const NUM_COLS = 8;

function draw(boardEl) {
    for (let i = 0; i < 30; i++) {
        diagonals.push([]);
    }

    for (let row = 0; row < NUM_ROWS; row++) {
        let rowEl = document.createElement('div');
        for (let col = 0; col < NUM_COLS; col++) {
            let tileEl = document.createElement('div');
            rowEl.appendChild(tileEl);

            const majorDiag = diagonals[7 - (row - col)];
            const minorDiag = diagonals[15 + (row + col)];

            majorDiag.push(tileEl);
            minorDiag.push(tileEl);

            tileDiagonals.set(tileEl, [majorDiag, minorDiag]);
        }

        boardEl.appendChild(rowEl);
    }
}

function highlight(tileEl) {
    for (let diagonal of highlighted) {
        for (let el of diagonal) {
            el.classList.remove('highlighted');
        }
    }

    if (tileEl) {
        highlighted = tileDiagonals.get(tileEl);

        for (let diagonal of highlighted) {
            for (let el of diagonal) {
                el.classList.add('highlighted');
            }
        }
    }
}
