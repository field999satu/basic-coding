document.addEventListener('DOMContentLoaded', () => {
    const gameBoard = document.getElementById('game-board');
    const moveCountElement = document.getElementById('move-count');
    const restartBtn = document.getElementById('restart-btn');
    const winMessage = document.getElementById('win-message');
    
    let cards = [];
    let flippedCards = [];
    let matchedPairs = 0;
    let moveCount = 0;
    let lockBoard = false;
    
    // Card images/symbols
    const cardSymbols = ['🍎', '🍌', '🍇', '🍊', '🍓', '🍒', '🍑', '🍍'];
    
    // Initialize the game
    function initGame() {
        // Reset game state
        cards = [];
        flippedCards = [];
        matchedPairs = 0;
        moveCount = 0;
        moveCountElement.textContent = moveCount;
        winMessage.style.display = 'none';
        gameBoard.innerHTML = '';
        lockBoard = false;
        
        // Create pairs of cards
        let gameCards = [...cardSymbols, ...cardSymbols];
        
        // Shuffle the cards
        shuffleArray(gameCards);
        
        // Create card elements
        gameCards.forEach((symbol, index) => {
            const card = document.createElement('div');
            card.className = 'card';
            card.dataset.symbol = symbol;
            card.dataset.index = index;
            
            const cardInner = document.createElement('div');
            cardInner.className = 'card-inner';
            
            const cardFront = document.createElement('div');
            cardFront.className = 'card-front';
            cardFront.textContent = symbol;
            
            const cardBack = document.createElement('div');
            cardBack.className = 'card-back';
            cardBack.textContent = '?';
            
            cardInner.appendChild(cardFront);
            cardInner.appendChild(cardBack);
            card.appendChild(cardInner);
            
            card.addEventListener('click', flipCard);
            gameBoard.appendChild(card);
            cards.push(card);
        });
    }
    
    // Shuffle array using Fisher-Yates algorithm
    function shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    }
    
    // Flip card function
    function flipCard() {
        if (lockBoard) return;
        if (this === flippedCards[0]) return;
        if (this.classList.contains('flipped') || this.classList.contains('matched')) return;
        
        this.classList.add('flipped');
        flippedCards.push(this);
        
        if (flippedCards.length === 2) {
            moveCount++;
            moveCountElement.textContent = moveCount;
            
            setTimeout(checkMatch, 600);
        }
    }
    
    // Check if cards match
    function checkMatch() {
        const [firstCard, secondCard] = flippedCards;
        const isMatch = firstCard.dataset.symbol === secondCard.dataset.symbol;
        
        if (isMatch) {
            disableCards();
            matchedPairs++;
            
            if (matchedPairs === cardSymbols.length) {
                setTimeout(() => {
                    winMessage.style.display = 'block';
                }, 500);
            }
        } else {
            unflipCards();
        }
        
        flippedCards = [];
    }
    
    // Disable matched cards
    function disableCards() {
        flippedCards.forEach(card => {
            card.classList.remove('flipped');
            card.classList.add('matched');
        });
    }
    
    // Unflip unmatched cards
    function unflipCards() {
        lockBoard = true;
        
        setTimeout(() => {
            flippedCards.forEach(card => {
                card.classList.remove('flipped');
            });
            lockBoard = false;
        }, 600);
    }
    
    // Restart game
    restartBtn.addEventListener('click', initGame);
    
    // Initialize the game
    initGame();
});