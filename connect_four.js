"use strict";
const getElement = selector => document.querySelector(selector);
const setMessage = text => getElement("#message").textContent = text;

const startGame = () => {
    const gamePiece = new GamePiece(getElement("#game_piece"));
    const game = new Game(getElement("#game_board"), gamePiece);
    setMessage(`${game.gamePiece.color}'s Turn`);
    return game;
};

document.addEventListener("DOMContentLoaded", () => {
    let game = startGame();

    const piece = getElement("#game_piece");
    const board = getElement("#game_board");

    piece.addEventListener("dragstart", () => piece.classList.add("dragging"));
    piece.addEventListener("dragend", () => piece.classList.remove("dragging"));

    board.addEventListener("dragover", evt => evt.preventDefault());

    board.addEventListener("drop", evt => {
        evt.preventDefault();
        game.takeTurn(evt.offsetX);

        if (game.checkWinner()) {
            setMessage(`${game.winner} Wins!`);
        } else if (game.isDraw) {
            setMessage("Draw!");
        } else {
            setMessage(`${game.gamePiece.color}'s Turn`);
        }
    });

    getElement("#new_game").addEventListener("click", () => {
        game = startGame();
    });
});
