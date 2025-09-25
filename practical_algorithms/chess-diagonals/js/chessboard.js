export default {
    draw,
    highlight
};




let allTiles = [];
const NUM_ROWS = 8;
const NUM_COLS = 8;

function draw(boardEl) {
    for (let row = 0; row < NUM_ROWS; row++) {
        let rowEl = document.createElement('div');
        for (let col = 0; col < NUM_COLS; col++) {
            let tileEl = document.createElement('div');
            tileEl.dataset.row = row;
            tileEl.dataset.col = col;

            rowEl.appendChild(tileEl);
        }

        boardEl.appendChild(rowEl);
    }

    allTiles = boardEl.querySelectorAll('div > div');
}

function highlight(tileEl) {
    for (let el of allTiles) {
        el.classList.remove('highlighted');
    }

    if (tileEl) {
        let rowEl = tileEl.parentNode;
        let boardEl = rowEl.parentNode;
        let tileRowIdx = [...boardEl.children].indexOf(rowEl);
        let tileColIdx = [...rowEl.childNodes].indexOf(tileEl);

        // highlight in the up-left
        for (let rowIdx = tileRowIdx, tileIdx = tileColIdx; rowIdx >= 0 && tileIdx >= 0; rowIdx--, tileIdx--) {
            const tile = findTile(rowIdx, tileIdx);
            tile?.classList?.add('highlighted');
        }

        // highlight in the up-right
        for (let rowIdx = tileRowIdx, tileIdx = tileColIdx; rowIdx >= 0 && tileIdx < NUM_COLS; rowIdx--, tileIdx++) {
            const tile = findTile(rowIdx, tileIdx);
            tile.classList?.add('highlighted');
        }

        // highlight in the down-left
        for (let rowIdx = tileRowIdx, tileIdx = tileColIdx; rowIdx < NUM_ROWS && tileIdx >= 0; rowIdx++, tileIdx--) {
            const tile = findTile(rowIdx, tileIdx);
            tile.classList?.add('highlighted');
        }

        // highlight in the down-right
        for (let rowIdx = tileRowIdx, tileIdx = tileColIdx; rowIdx < NUM_ROWS && tileIdx < NUM_COLS; rowIdx++, tileIdx++) {
            const tile = findTile(rowIdx, tileIdx);
            tile.classList?.add('highlighted');
        }
    }
}

function findTile(row, col) {
    if (row >= NUM_ROWS) return;
    if (col >= NUM_COLS) return;

    for (let el of allTiles) {
        if (el.dataset.row == row && el.dataset.col == col) {
            return el;
        }
    }
    //return document.querySelector(`
    //        #board >
    //        div:nth-child(${row + 1}) >
    //        div:nth-child(${col + 1})
    //`);
}
