// ----- Maze Data -----
const maze = [
 [1,1,1,1,1,1,1,1,1,1],
 [1,0,0,0,1,0,0,0,0,1],
 [1,0,1,0,1,0,1,1,0,1],
 [1,0,1,0,0,0,0,1,0,1],
 [1,0,1,1,1,1,0,1,0,1],
 [1,0,0,0,0,1,0,1,0,1],
 [1,1,1,1,0,1,0,1,0,1],
 [1,0,0,1,0,0,0,1,0,1],
 [1,0,1,1,1,1,1,1,0,1],
 [1,1,1,1,1,1,1,1,1,1]
];

// Player Starting Position
let player = { x: 1, y: 1 };

// Exit Position
const exit = { x: 8, y: 8 };

const canvas = document.getElementById("mazeCanvas");
const ctx = canvas.getContext("2d");

const size = 40; // Each cell size

// Draw Maze
function drawMaze() {
    for (let y = 0; y < 10; y++) {
        for (let x = 0; x < 10; x++) {
            ctx.fillStyle = maze[y][x] === 1 ? "#000" : "#ddd";
            ctx.fillRect(x * size, y * size, size, size);
        }
    }

    // Draw Exit
    ctx.fillStyle = "green";
    ctx.fillRect(exit.x * size, exit.y * size, size, size);

    // Draw Player
    ctx.fillStyle = "red";
    ctx.beginPath();
    ctx.arc(player.x * size + size/2, player.y * size + size/2, size/3, 0, Math.PI * 2);
    ctx.fill();
}

drawMaze();

// Movement Function
function move(dx, dy) {
    const newX = player.x + dx;
    const newY = player.y + dy;

    // Check wall
    if (maze[newY][newX] === 0) {
        player.x = newX;
        player.y = newY;
    }

    drawMaze();
    checkWin();
}

function checkWin() {
    if (player.x === exit.x && player.y === exit.y) {
        document.getElementById("message").innerText = "🎉 YOU WIN! 🎉";
    }
}

// Controls
document.addEventListener("keydown", function(e) {
    if (e.key === "ArrowUp") move(0, -1);
    if (e.key === "ArrowDown") move(0, 1);
    if (e.key === "ArrowLeft") move(-1, 0);
    if (e.key === "ArrowRight") move(1, 0);
});
