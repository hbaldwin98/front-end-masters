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

function countPaths(startingDigit, hopCount) {
    if (hopCount == 0) return 1;

    let priorPathCounts = Array(10).fill(1);
    for (let hops = 0; hops < hopCount; hops++) {
        let pathCounts = Array(10).fill(0);
        for (let digit = 0; digit <= 9; digit++) {
            for (let n in nearbyKeys[digit]) {
                pathCounts[digit] += priorPathCounts[n];
            }
        }

        priorPathCounts = pathCounts;
    }

    return priorPathCounts[startingDigit];
}

countPathsDfs = memoize(countPathsDfs);

// Depth first
function countPathsDfs(startingDigit, hopCount) {
    if (hopCount === 0) {
        return 1;
    }

    let count = 0;
    for (let key of nearbyKeys[startingDigit]) {
        const c = countPathsDfs(key, hopCount - 1);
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

// If we've already done work, don't do it again! 
// Memoization saves lives (time) but uses more memory
function memoize(fn) {
    var cache = {};
    return function memoized(start, length) {
        if (!cache[`${start}:${length}`]) {
            cache[`${start}:${length}`] = fn(start, length);
        }

        return cache[`${start}:${length}`];
    };
}
