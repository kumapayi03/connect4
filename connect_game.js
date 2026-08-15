"use strict";

class Game {
    #ctx = null;
    #gameBoard = null;
    #rows = 6;
    #columns = 7;

    constructor(canvas, gamePiece) {
        this.gamePiece = gamePiece;
        this.winner = null;
        this.#ctx = canvas.getContext("2d");

        this.#gameBoard = Array.from({ length: this.#rows }, () => Array(this.#columns).fill(""));

        this.#drawBoard(canvas.width, canvas.height);
    }

    #drawBoard(canvasWidth, canvasHeight) {
        const ctx = this.#ctx;
        const gradient = ctx.createLinearGradient(0, 30, 0, canvasHeight);
        gradient.addColorStop(0, "#2f6fd1");
        gradient.addColorStop(1, "#1b3f8c");

        ctx.fillStyle = gradient;
        ctx.fillRect(0, 30, canvasWidth, canvasHeight - 30);
        ctx.lineWidth = 2;
        ctx.strokeStyle = "#12275c";
        ctx.strokeRect(1, 31, canvasWidth - 2, canvasHeight - 32);

        for (let row = 0; row < this.#rows; row++) {
            for (let col = 0; col < this.#columns; col++) {
                ctx.beginPath();
                ctx.arc((col * 100) + 50, (row * 100) + 90, 40, 0, Math.PI * 2);
                ctx.fillStyle = "#f5f7fa";
                ctx.fill();
                ctx.lineWidth = 1;
                ctx.strokeStyle = "rgba(0, 0, 0, 0.15)";
                ctx.stroke();
            }
        }

        ctx.fillStyle = "#12275c";
        for (let col = 0; col <= this.#columns; col++) {
            ctx.fillRect((col * 100) - 10, 20, 20, 10);
        }
    }

    #addToColumn(col) {
        let row = -1;
        for (let i = this.#rows - 1; i >= 0; i--) {
            if (this.#gameBoard[i][col] === "") {
                row = i;
                break;
            }
        }

        if (row === -1) return;

        this.#gameBoard[row][col] = this.gamePiece.color;

        const ctx = this.#ctx;
        const base = this.gamePiece.color === "Red" ? "#e63946" : "#f4c724";
        const shine = this.gamePiece.color === "Red" ? "#ff8577" : "#fff2a8";
        const gradient = ctx.createRadialGradient(
            (col * 100) + 38, (row * 100) + 74, 4,
            (col * 100) + 50, (row * 100) + 90, 40
        );
        gradient.addColorStop(0, shine);
        gradient.addColorStop(1, base);

        ctx.beginPath();
        ctx.arc((col * 100) + 50, (row * 100) + 90, 40, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();
        ctx.lineWidth = 1;
        ctx.strokeStyle = "rgba(0, 0, 0, 0.25)";
        ctx.stroke();
    }

    #isWinner(state, row, col) {
        const color = this.#gameBoard[row][col];

        if (state.color === color && color !== "") {
            state.count++;
            if (state.count === 4) {
                this.winner = state.color;
                return true;
            }
        } else {
            state.color = color;
            state.count = (color === "") ? 0 : 1;
        }

        return false;
    }

    #isLeftToRightWinner(state, row, col) {
        while (row < this.#rows && col < this.#columns) {
            if (this.#isWinner(state, row, col)) return true;
            row++;
            col++;
        }
        return false;
    }

    #isRightToLeftWinner(state, row, col) {
        while (row < this.#rows && col >= 0) {
            if (this.#isWinner(state, row, col)) return true;
            row++;
            col--;
        }
        return false;
    }

    takeTurn(x) {
        if (this.winner || this.isDraw) return;

        const col = Math.floor(x / 100);
        if (col < 0 || col >= this.#columns) return;

        this.#addToColumn(col);

        if (!this.checkWinner() && !this.isDraw) {
            this.gamePiece.redraw();
        }
    }

    get isDraw() {
        return this.#gameBoard.every(row => row.every(cell => cell !== ""));
    }

    checkWinner() {
        let state;

        for (let row = 0; row < this.#rows; row++) {
            state = { count: 0, color: "" };
            for (let col = 0; col < this.#columns; col++) {
                if (this.#isWinner(state, row, col)) return true;
            }
        }

        for (let col = 0; col < this.#columns; col++) {
            state = { count: 0, color: "" };
            for (let row = 0; row < this.#rows; row++) {
                if (this.#isWinner(state, row, col)) return true;
            }
        }

        for (let col = 0; col < this.#columns; col++) {
            state = { count: 0, color: "" };
            if (this.#isLeftToRightWinner(state, 0, col)) return true;
        }
        for (let row = 1; row < this.#rows; row++) {
            state = { count: 0, color: "" };
            if (this.#isLeftToRightWinner(state, row, 0)) return true;
        }

        for (let col = this.#columns - 1; col >= 0; col--) {
            state = { count: 0, color: "" };
            if (this.#isRightToLeftWinner(state, 0, col)) return true;
        }
        for (let row = 1; row < this.#rows; row++) {
            state = { count: 0, color: "" };
            if (this.#isRightToLeftWinner(state, row, this.#columns - 1)) return true;
        }

        return false;
    }
}
