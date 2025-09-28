import deePool from "../node_modules/deepool/dist/esm/deePool.mjs";

export default {
	loadWords,
	findWords
};

let dict = {};
let isWord = Symbol("is-word");
let pool = deePool.create(() => []);
pool.grow(23);

function loadWords(wordList) {
	let nodeCount = 0;
	if (Object.keys(dict).length > 0) {
		dict = {};
	}

	for (let word of wordList) {
		let node = dict;
		for (let letter of word) {
			if (!node[letter]) {
				node[letter] = {
					[isWord]: false
				};
				nodeCount++;
			}

			node = node[letter];
		}

		node[isWord] = true;
	}

	return nodeCount;
}

function findWords(input, prefix = "", node = dict) {
	let allWords;
	try {
		allWords = findAllWords(input, prefix, node);
		return [...allWords];
	}
	finally {
		if (allWords !== undefined) {
			allWords.length = 0;
			pool.recycle(allWords);
		}
	}
}

function findAllWords(input, prefix = "", node = dict) {
	let words = pool.use();
	if (node[isWord]) {
		words.push(prefix);
	}

	for (let i = 0; i < input.length; i++) {
		let currentLetter = input[i];

		if (node[currentLetter]) {
			let remainingLetters = pool.use();
			remainingLetters.push(
				...input.slice(0, i),
				...input.slice(i + 1)
			);

			let moreWords = findAllWords(remainingLetters, prefix + currentLetter, node[currentLetter])
			words.push(...moreWords);

			moreWords.length, remainingLetters.length = 0;
			pool.recycle(moreWords);
			pool.recycle(remainingLetters);
		}
	}

	let wordsSet = new Set(words);

	words.length = 0;
	words.push(...wordsSet);

	return words;
}

