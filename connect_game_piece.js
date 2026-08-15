"use strict";

class GamePiece {
    #ctx = null;
    #color = null;

    constructor(canvas) {
        this.#ctx = canvas.getContext("2d");
        this.#setColor();
        this.#draw();
    }

    #setColor() {
        this.#color = (this.#color === "Red") ? "Yellow" : "Red";
    }

    #draw() {
        const ctx = this.#ctx;
        const base = this.#color === "Red" ? "#e63946" : "#f4c724";
        const shine = this.#color === "Red" ? "#ff8577" : "#fff2a8";
        const gradient = ctx.createRadialGradient(28, 24, 4, 40, 40, 40);
        gradient.addColorStop(0, shine);
        gradient.addColorStop(1, base);

        ctx.beginPath();
        ctx.arc(40, 40, 37, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = "rgba(0, 0, 0, 0.25)";
        ctx.stroke();
    }

    get color() {
        return this.#color;
    }

    redraw() {
        this.#ctx.clearRect(0, 0, this.#ctx.canvas.width, this.#ctx.canvas.height);
        this.#setColor();
        this.#draw();
    }
}
