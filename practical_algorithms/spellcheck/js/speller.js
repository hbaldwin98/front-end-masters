export default {
    check,
    lookup,
};

let elements;
let symbols = {};

await loadPeriodicTable();


// ****************************

async function loadPeriodicTable() {
    elements = await (await fetch("periodic-table.json")).json();
    for (const element of elements) {
        symbols[element.symbol.toLowerCase()] = element;
    }
}

function findCandidates(inputWord) {
    if (inputWord.length <= 0) {
        return [];
    }

    const oneLetterSymbols = [];
    const twoLetterSymbols = [];
    for (let i = 0; i < inputWord.length; i++) {
        const slice = inputWord[i];
        if (slice in symbols && !oneLetterSymbols.includes(slice)) {
            oneLetterSymbols.push(symbols[slice]);
        }

        if (i + 1 < inputWord.length) {
            const slice = inputWord.slice(i, i + 2);
            if (slice in symbols && !twoLetterSymbols.includes(slice)) {
                twoLetterSymbols.push(symbols[slice]);
            }
        }
    }

    return [...twoLetterSymbols, ...oneLetterSymbols];
}

function check(inputWord) {
    return spellWord(findCandidates(inputWord), inputWord);
}

function spellWord(candidates, inputWord) {
    if (inputWord.length <= 0 || candidates.length === 0) {
        return [];
    }

    for (const element of candidates) {
        const symbol = element.symbol.toLowerCase();
        if (symbol.length > inputWord.length) {
            continue;
        }

        // did this symbol match our 1 - 2 character slice
        const sliced = inputWord.slice(0, symbol.length);
        if (sliced === symbol) {
            // if we have more characters, recursively go down
            // till we find all the elements
            if (inputWord.length > symbol.length) {
                let res = spellWord(candidates, inputWord.slice(symbol.length));
                if (res.length > 0) {
                    return [symbol, ...res];
                }
                // otherwise just return our symbol, we found our only match.
            } else {
                return [symbol]
            }
        }
    }

    return [];
}

function lookup(elementSymbol) {
    return symbols?.[elementSymbol] ?? {};
}
