import React, { useState } from 'react';

// Create a 200x200 grid (1 = wall, 0 = walkable path, sections labeled A-Z)
const generateGrid = (size) => {
    let grid = Array.from({ length: size }, () => Array(size).fill(0));

    // Add random walls (1 = obstacle) and sections (A-Z)
    const sections = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    let sectionIndex = 0;
    for (let i = 10; i < size; i += 20) {
        for (let j = 10; j < size; j += 20) {
            grid[i][j] = sections[sectionIndex % sections.length];  // Assign sections A to Z
            sectionIndex++;
        }
    }

    // Add random walls
    for (let i = 0; i < size; i++) {
        grid[i][Math.floor(Math.random() * size)] = 1;  // Randomly place walls
    }

    return grid;
};

const mallLayout = generateGrid(200);  // 200x200 grid

// Manhattan Distance Heuristic for A* algorithm
const manhattanDistance = (start, end) => Math.abs(start[0] - end[0]) + Math.abs(start[1] - end[1]);

// A* Pathfinding Algorithm to calculate the shortest path
const findPath = (start, end, grid) => {
    const directions = [
        [0, 1], [1, 0], [0, -1], [-1, 0]  // Right, Down, Left, Up
    ];
    let openSet = [start];
    const cameFrom = {};
    const gScore = Array.from({ length: grid.length }, () => Array(grid[0].length).fill(Infinity));
    const fScore = Array.from({ length: grid.length }, () => Array(grid[0].length).fill(Infinity));
    gScore[start[0]][start[1]] = 0;
    fScore[start[0]][start[1]] = manhattanDistance(start, end);

    while (openSet.length > 0) {
        let current = openSet.reduce((acc, node) =>
            fScore[node[0]][node[1]] < fScore[acc[0]][acc[1]] ? node : acc, openSet[0]);

        if (current[0] === end[0] && current[1] === end[1]) {
            let path = [];
            while (current) {
                path.push(current);
                current = cameFrom[`${current[0]},${current[1]}`];
            }
            return path.reverse();
        }

        openSet = openSet.filter(node => node[0] !== current[0] || node[1] !== current[1]);

        for (let [dx, dy] of directions) {
            const neighbor = [current[0] + dx, current[1] + dy];
            if (
                neighbor[0] >= 0 && neighbor[0] < grid.length &&
                neighbor[1] >= 0 && neighbor[1] < grid[0].length &&
                grid[neighbor[0]][neighbor[1]] !== 1
            ) {
                const tentativeGScore = gScore[current[0]][current[1]] + 1;
                if (tentativeGScore < gScore[neighbor[0]][neighbor[1]]) {
                    cameFrom[`${neighbor[0]},${neighbor[1]}`] = current;
                    gScore[neighbor[0]][neighbor[1]] = tentativeGScore;
                    fScore[neighbor[0]][neighbor[1]] = tentativeGScore + manhattanDistance(neighbor, end);
                    if (!openSet.some(n => n[0] === neighbor[0] && n[1] === neighbor[1])) {
                        openSet.push(neighbor);
                    }
                }
            }
        }
    }
    return [];
};

const MallNavigation = () => {
    const [userLocation, setUserLocation] = useState([0, 0]);  // User starts at top-left corner
    const [path, setPath] = useState([]);
    const [destination, setDestination] = useState(null);

    const handleNavigation = (section) => {
        const destinationCoords = findSectionCoords(section);
        const calculatedPath = findPath(userLocation, destinationCoords, mallLayout);
        setPath(calculatedPath);
        setDestination(section);
    };

    const findSectionCoords = (section) => {
        for (let i = 0; i < mallLayout.length; i++) {
            for (let j = 0; j < mallLayout[i].length; j++) {
                if (mallLayout[i][j] === section) {
                    return [i, j];
                }
            }
        }
        return null;
    };

    return (
        <>
            <div className="flex flex-col items-center space-y-6">
                <h1 className="text-2xl font-bold mb-4">Mall Navigation - 200x200 Grid</h1>

                {/* Mall Layout Grid */}
                <div className="overflow-auto" style={{ maxHeight: '80vh', maxWidth: '80vw' }}>
                    <div
                        className="grid gap-1"
                        style={{
                            gridTemplateColumns: `repeat(${mallLayout[0].length}, 1fr)`,
                            gridAutoRows: '10px',
                        }}
                    >
                        {mallLayout.map((row, rowIndex) =>
                            row.map((cell, colIndex) => (
                                <div
                                    key={`${rowIndex}-${colIndex}`}
                                    className={`w-2 h-2 flex items-center justify-center border ${cell === 1 ? 'bg-gray-800' : cell ? 'bg-blue-300' : 'bg-gray-100'
                                        } ${path.some(([x, y]) => x === rowIndex && y === colIndex) ? 'bg-green-400' : ''
                                        } ${userLocation[0] === rowIndex && userLocation[1] === colIndex ? 'border-4 border-red-500' : ''
                                        }`}
                                >
                                    {cell && typeof cell === 'string' ? cell : ''}
                                </div>
                            ))
                        )}
                    </div>
                </div>

                {/* Navigation Controls */}
                <div className="flex space-x-4 mt-4">
                    <button onClick={() => handleNavigation('A')} className="bg-blue-500 text-white px-4 py-2 rounded">Go to Section A</button>
                    <button onClick={() => handleNavigation('B')} className="bg-blue-500 text-white px-4 py-2 rounded">Go to Section B</button>
                    <button onClick={() => handleNavigation('C')} className="bg-blue-500 text-white px-4 py-2 rounded">Go to Section C</button>
                    <button onClick={() => handleNavigation('D')} className="bg-blue-500 text-white px-4 py-2 rounded">Go to Section D</button>
                    {/* Add more buttons for other sections */}
                </div>

                {/* Display current destination */}
                <div className="text-xl mt-4">
                    Current Destination: {destination || 'None'}
                </div>
            </div>

        </>

    );
};

export default MallNavigation;
