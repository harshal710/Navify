import React, { useState } from 'react';
import { FaStore, FaShoppingCart, FaUtensils, FaChild } from 'react-icons/fa';
import { BsFillPersonFill } from 'react-icons/bs';

// Example RFID data: each tag is mapped to a specific section location
const rfidTags = {
  RFID_1: [5, 10],  // Electronics section
  RFID_2: [15, 25], // Grocery section
  RFID_3: [30, 45], // Food Court section
  RFID_4: [70, 85], // Clothing section
};

// Generate a 100x100 grid (1 = wall, 0 = walkable path)
const generateGrid = (size) => {
  let grid = Array.from({ length: size }, () => Array(size).fill(0));

  // Add random walls (1 = obstacle)
  for (let i = 0; i < size; i++) {
    grid[i][Math.floor(Math.random() * size)] = 1;  // Randomly place walls
  }

  return grid;
};

const mallLayout = generateGrid(100);  // 100x100 grid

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
      return path.reverse();  // Return the path from start to end
    }

    openSet = openSet.filter(node => node[0] !== current[0] || node[1] !== current[1]);

    for (let [dx, dy] of directions) {
      const neighbor = [current[0] + dx, current[1] + dy];
      if (
        neighbor[0] >= 0 && neighbor[0] < grid.length &&
        neighbor[1] >= 0 && neighbor[1] < grid[0].length &&
        grid[neighbor[0]][neighbor[1]] !== 1  // Avoid walls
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

const MallNavigationWithRFID = () => {
  const [userLocation, setUserLocation] = useState([0, 0]);  // Start at top-left corner
  const [destination, setDestination] = useState(null);
  const [path, setPath] = useState([]);  // Holds the calculated path

  // Mock RFID scan: This simulates an RFID scan and updates user location
  const handleRFIDScan = (rfidTag) => {
    const newLocation = rfidTags[rfidTag];
    if (newLocation) {
      setUserLocation(newLocation);  // Update user location to RFID tag location

      // If a destination is selected, calculate path
      if (destination) {
        const calculatedPath = findPath(newLocation, destination, mallLayout);
        setPath(calculatedPath);
      }
    } else {
      alert('RFID tag not found!');
    }
  };

  const handleSetDestination = (sectionCoords) => {
    setDestination(sectionCoords);
    const calculatedPath = findPath(userLocation, sectionCoords, mallLayout);
    setPath(calculatedPath);
  };

  return (
    <div className="flex flex-col items-center p-6 bg-gray-100">
      <h1 className="text-3xl font-bold mb-8 text-blue-600">Mall Navigation with RFID</h1>

      {/* Mall Layout Grid */}
      <div className="overflow-auto mb-6" style={{ maxHeight: '70vh', maxWidth: '80vw' }}>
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
                className={`w-4 h-4 flex items-center justify-center border ${
                  cell === 1 ? 'bg-gray-800' : 'bg-gray-100'  // Walls and paths
                } ${
                  path.some(([x, y]) => x === rowIndex && y === colIndex) ? 'bg-green-400' : ''  // Path highlighting in green
                } ${
                  userLocation[0] === rowIndex && userLocation[1] === colIndex ? 'border-4 border-red-500' : ''  // Current location
                }`}
              >
                {userLocation[0] === rowIndex && userLocation[1] === colIndex && (
                  <BsFillPersonFill className="text-red-500 text-lg" />
                )}
              </div>
            ))
          )}
        </div>
      </div>

      {/* Simulate RFID Scanning */}
      <div className="grid grid-cols-2 gap-4 mt-4">
        <button
          onClick={() => handleRFIDScan('RFID_1')}
          className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg flex items-center"
        >
          <FaStore className="mr-2" />
          Go to Electronics (RFID_1)
        </button>
        <button
          onClick={() => handleRFIDScan('RFID_2')}
          className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg flex items-center"
        >
          <FaShoppingCart className="mr-2" />
          Go to Grocery (RFID_2)
        </button>
        <button
          onClick={() => handleRFIDScan('RFID_3')}
          className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-2 rounded-lg flex items-center"
        >
          <FaUtensils className="mr-2" />
          Go to Food Court (RFID_3)
        </button>
        <button
          onClick={() => handleRFIDScan('RFID_4')}
          className="bg-purple-500 hover:bg-purple-600 text-white px-6 py-2 rounded-lg flex items-center"
        >
          <FaChild className="mr-2" />
          Go to Clothing (RFID_4)
        </button>
      </div>

      {/* Display current location */}
      <div className="text-xl mt-8 text-gray-700">
        Current Location: {userLocation ? `Row: ${userLocation[0]}, Column: ${userLocation[1]}` : 'None'}
      </div>
    </div>
  );
};

export default MallNavigationWithRFID;
