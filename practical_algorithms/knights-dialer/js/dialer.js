export default {
    reachableKeys,
    countPaths,
    listAcyclicPaths
};

let dialpad = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9],
    [, 0,],
]

// Instead of computing these all the time,
// this algorithm has pre-known information.
// Why compute it needlessly when we can just...store it?
let nearbyKeys = [
    [4, 6],
    [6, 8],
    [7, 9],
    [4, 8],
    [3, 9, 0],
    [],
    [1, 7, 0],
    [2, 6],
    [1, 3],
    [2, 4],
];

// ****************************

function reachableKeys(startingDigit) {
    return nearbyKeys[startingDigit];
}

// Breadth first
function countPathsBfs(startingDigit, hopCount) {
    let queue = [startingDigit];
    let count = -1;

    while (queue.length && hopCount > 0) {
        let levelSize = queue.length;
        for (let i = 0; i < levelSize; i++) {
            let currentDigit = queue.shift();
            queue.push(...nearbyKeys[currentDigit]);
            count += nearbyKeys[currentDigit].length;
        }

        hopCount--;
    }

    return count;
}


// Depth first
function countPaths(startingDigit, hopCount, memo = {}) {
    if (hopCount === 0) {
        return 1;
    }

    let count = 0;
    for (let key of nearbyKeys[startingDigit]) {
        if (memo[`${key}${hopCount}`] !== undefined) {
            count += memo[`${key}${hopCount}`]
            continue;
        }

        const c = countPaths(key, hopCount - 1, memo);
        memo[`${key}${hopCount}`] = c;
        count += c;
    }

    return count;
}

function listAcyclicPaths(startingDigit) {
    const paths = [];
    const nextHops = nearbyKeys[startingDigit];
    for (let nextHop of nextHops) {
        let path = [startingDigit, nextHop];
        followPath(path, paths);
    }

    return paths;
}

function followPath(path, paths) {
    let nextHops = nearbyKeys[path[path.length - 1]];
    let pathForwardFound = false;

    for (let nextHop of nextHops) {
        if (!path.includes(nextHop)) {
            pathForwardFound = true;
            let nextPath = [...path, nextHop];
            followPath(nextPath, paths);
        }
    }

    if (!pathForwardFound) {
        paths.push(path);
    }
}
