let cells = document.querySelectorAll(".cell")
let playerScoreElement = document.getElementById("playerScore")
let tieScoreElement = document.getElementById("tieScore")
let computerScoreElement = document.getElementById("computerScore")

let board = ["", "", "", "", "", "", "", "", ""]
let gameOver = false

let playerScore = 0
let tieScore = 0
let computerScore = 0

const WINNING_COMBINATIONS = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
]

function handleCellClick(e){
    let index = e.target.dataset.index

    if(board[index] !== "" || gameOver){
        return
    }

    board[index] = "X"
    e.target.textContent = "X"

    let winner = checkWinner()
    if(winner){
        endGame(winner)
        return
    }

    computerMove()
}

function computerMove(){
    let emptyIndexes = []

    for(let i = 0; i < board.length; i++){
        if(board[i] === ""){
            emptyIndexes.push(i)
        }
    }

    if(emptyIndexes.length === 0){
        return
    }

    let randomIndex = emptyIndexes[Math.floor(Math.random() * emptyIndexes.length)]

    board[randomIndex] = "O"
    cells[randomIndex].textContent = "O"

    let winner = checkWinner()
    if(winner){
        endGame(winner)
    }
}

function checkWinner(){
    for(let combination of WINNING_COMBINATIONS){
        let a = combination[0]
        let b = combination[1]
        let c = combination[2]

        if(board[a] !== "" && board[a] === board[b] && board[a] === board[c]){
            return board[a]
        }
    }

    if(!board.includes("")){
        return "tie"
    }

    return null
}

function endGame(winner){
    gameOver = true

    if(winner === "X"){
        playerScore++
        playerScoreElement.textContent = playerScore
    } else if(winner === "O"){
        computerScore++
        computerScoreElement.textContent = computerScore
    } else if(winner === "tie"){
        tieScore++
        tieScoreElement.textContent = tieScore
    }

    setTimeout(resetBoard, 1000)
}

function resetBoard(){
    board = ["", "", "", "", "", "", "", "", ""]
    gameOver = false

    cells.forEach(cell => {
        cell.textContent = ""
    })
}

cells.forEach(cell => {
    cell.addEventListener("click", handleCellClick)
})