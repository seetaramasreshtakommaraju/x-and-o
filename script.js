const cells = document.querySelectorAll('.cell');
const status = document.getElementById('status');
const reset = document.getElementById('reset');
let currentPlayer = 'X';
let board = ['', '', '', '', '', '', '', '', ''];
let gameActive = true;

const winPatterns = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
];

cells.forEach(cell => {
    cell.addEventListener('click', handleClick);
});

reset.addEventListener('click', resetGame);

function handleClick(e) {
    const idx = e.target.dataset.index;
    
    if (board[idx] !== '' || !gameActive) return;
    
    board[idx] = currentPlayer;
    e.target.textContent = currentPlayer;
    e.target.classList.add('taken', currentPlayer.toLowerCase());
    
    if (checkWin()) {
        status.textContent = `Player ${currentPlayer} Wins! 🎉`;
        status.classList.add('winner');
        gameActive = false;
        return;
    }
    
    if (board.every(cell => cell !== '')) {
        status.textContent = "It's a Draw!";
        gameActive = false;
        return;
    }
    
    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    status.textContent = `Player ${currentPlayer}'s Turn`;
}

function checkWin() {
    return winPatterns.some(pattern => {
        const [a, b, c] = pattern;
        return board[a] && board[a] === board[b] && board[a] === board[c];
    });
}

function resetGame() {
    board = ['', '', '', '', '', '', '', '', ''];
    currentPlayer = 'X';
    gameActive = true;
    status.textContent = "Player X's Turn";
    status.classList.remove('winner');
    cells.forEach(cell => {
        cell.textContent = '';
        cell.classList.remove('taken', 'x', 'o');
    });
}