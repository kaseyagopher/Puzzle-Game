let pieces = []
let gameActive = true
let piecesOrder = [1, 2, 3, 4, 5, 6, 7, 8]
const ROWS = 3
const COLS = 3

function startPuzzle(imagePath) {
    gameActive = true
    createPuzzlePieces(imagePath, ROWS, COLS)
}
window.startPuzzle = startPuzzle

document.addEventListener('keydown', (e) => 
    {
        if(gameActive){
            switch (e.key) {
                case 'ArrowUp':
                    moveManagerPiece(-3); // Déplacement vers le haut
                    checkForWin()
                    break;
                case 'ArrowDown':
                    moveManagerPiece(3); // Déplacement vers le bas
                    checkForWin()
                    break;
                case 'ArrowLeft':
                    moveManagerPiece(-1);
                    checkForWin() // Déplacement vers la gauche
                    break;
                case 'ArrowRight':
                    moveManagerPiece(1);
                    checkForWin() // Déplacement vers la droite
                    break;
            }
        }
    }
);

// Fonction pour mélanger les pièces du puzzle
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

// Fonction pour diviser l'image en pièces
function createPuzzlePieces(imagePath, rows, columns) {
    const puzzleContainer = document.getElementById('puzzle-container')
    puzzleContainer.innerHTML = ''
    pieces = []

    for (let i = 0; i < rows * columns; i++) {
        const piece = document.createElement('div');
        
        if(i == 8){
            piece.className = 'puzzle-piece-manager';
            piece.id = "manager"
            piece.style.backgroundColor = 'gray';
        }else{
            piece.id = i + 1 ;
            piece.className = 'puzzle-piece';
            piece.style.backgroundImage = `url(${imagePath})`;
            piece.style.backgroundPosition =  `-${(i % columns) * 100}px -${Math.floor(i / rows) * 100}px`;
        }
        
        
        piece.addEventListener('click', (e) => {

            // Implementez l'interaction utilisateur ici (par exemple, échanger des pièces)
            console.log(`Piece ${i + 1} clicked`);
        });
        
        pieces.push(piece);
    }

    shuffleArray(pieces); // Mélangez les pièces
    pieces.forEach(piece => {
        
        puzzleContainer.appendChild(piece);
    });
}


// Diriger la case vide (mouvement valide : cases adjacentes uniquement)
function moveManagerPiece(offset) {
    if (!pieces || pieces.length === 0) return
    const managerIndex = pieces.findIndex(piece => piece.id === 'manager')
    if (managerIndex === -1) return

    const targetIndex = managerIndex + offset
    if (targetIndex < 0 || targetIndex >= pieces.length) return

    const managerCol = managerIndex % COLS
    const managerRow = Math.floor(managerIndex / COLS)
    const targetCol = targetIndex % COLS
    const targetRow = Math.floor(targetIndex / COLS)

    // Vérifier que la case cible est adjacente (même ligne ou même colonne, distance 1)
    const isAdjacent = (Math.abs(managerCol - targetCol) === 1 && managerRow === targetRow) ||
                      (Math.abs(managerRow - targetRow) === 1 && managerCol === targetCol)
    if (!isAdjacent) return

    [pieces[managerIndex], pieces[targetIndex]] = [pieces[targetIndex], pieces[managerIndex]]
    updatePuzzleDisplay()
}

function updatePuzzleDisplay() {
    const puzzleContainer = document.getElementById('puzzle-container')
    puzzleContainer.innerHTML = ''
    pieces.forEach(piece => puzzleContainer.appendChild(piece))
}

function checkForWin() {
    
    const currentOrder = pieces.map(piece => {
        const id = parseInt(piece.id);
        return Number.isInteger(id) ? id : null; // Assurez-vous que l'id est un nombre entier
    }).filter(id => id !== null); 
    
    // Comparez la disposition actuelle avec la disposition correcte
    if (arraysAreEqual(currentOrder, piecesOrder)) {
        gameActive = false
        showWinMessage()
    }
}

function showWinMessage() {
    const container = document.getElementById('puzzle-container')
    const msg = document.createElement('div')
    msg.className = 'win-message'
    msg.textContent = 'Félicitations, vous avez gagné !'
    container.appendChild(msg)
}

// Fonction pour vérifier si deux tableaux sont égaux
function arraysAreEqual(array1, array2) {
    return JSON.stringify(array1) === JSON.stringify(array2);
}