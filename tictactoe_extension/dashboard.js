// =============================================
// TicTacToe Game Class + Dashboard Widget
// This file is part of the TicTacToe Extension.
// When this extension is deleted, the game and
// widget are completely removed from the dashboard.
// =============================================

class TicTacToe {
    constructor(element) {
        this.element = element;
        this.element.innerHTML = `
            <div class="tictactoe-container">
                <style>
                    .tictactoe-container {
                        display: flex;
                        flex-direction: column;
                        align-items: center;
                        justify-content: space-between;
                        width: 100%;
                        height: 100%;
                        box-sizing: border-box;
                        padding: 10px;
                        background-color: #98d4f5;
                        font-family: 'Outfit', 'Inter', sans-serif;
                    }
                    .tictactoe-grid-wrapper {
                        position: relative;
                        width: 180px;
                        height: 180px;
                        margin: 0 auto;
                    }
                    .tictactoe-grid {
                        display: grid;
                        grid-template-columns: repeat(3, 1fr);
                        grid-template-rows: repeat(3, 1fr);
                        gap: 6px;
                        width: 100%;
                        height: 100%;
                        background-color: #3c126d;
                        padding: 6px;
                        border-radius: 10px;
                        box-sizing: border-box;
                    }
                    .tictactoe-cell {
                        background-color: #120224;
                        border-radius: 6px;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        cursor: pointer;
                        position: relative;
                        box-sizing: border-box;
                        transition: all 0.2s ease;
                    }
                    .tictactoe-cell.selected {
                        outline: 2px solid #e02bf5;
                        box-shadow: 0 0 10px #e02bf5, inset 0 0 10px #e02bf5;
                    }
                    .tictactoe-cell.winning-cell {
                        outline: 2px solid #00f0ff !important;
                        box-shadow: 0 0 15px #00f0ff, inset 0 0 15px #00f0ff !important;
                    }
                    .x-mark, .o-mark {
                        width: 80%;
                        height: 80%;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                    }
                    .x-mark svg line {
                        stroke: #38b6ff;
                        stroke-width: 3.5;
                        stroke-linecap: round;
                        filter: drop-shadow(0 0 2px #38b6ff) drop-shadow(0 0 6px #38b6ff);
                    }
                    .o-mark svg circle {
                        stroke: #ff2a5f;
                        stroke-width: 3.5;
                        fill: none;
                        filter: drop-shadow(0 0 2px #ff2a5f) drop-shadow(0 0 6px #ff2a5f);
                    }
                    .tictactoe-controls {
                        display: flex;
                        gap: 15px;
                        align-items: center;
                        justify-content: center;
                        background-color: #1c1c1e;
                        padding: 6px 18px;
                        border-radius: 15px;
                        margin-top: 5px;
                        width: fit-content;
                    }
                    .tictactoe-btn {
                        background: none;
                        border: none;
                        color: #72a0c1;
                        cursor: pointer;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        padding: 6px;
                        transition: all 0.2s ease;
                        outline: none;
                    }
                    .tictactoe-btn.arrow {
                        width: 32px;
                        height: 24px;
                        border-radius: 6px;
                    }
                    .tictactoe-btn.arrow svg {
                        width: 100%;
                        height: 100%;
                        fill: #78a4f4;
                        transition: all 0.2s ease;
                    }
                    .tictactoe-btn.arrow:hover svg, .tictactoe-btn.arrow.active svg {
                        fill: #00d2ff;
                        filter: drop-shadow(0 0 3px #00d2ff) drop-shadow(0 0 8px #00d2ff);
                    }
                    .tictactoe-btn.arrow.active {
                        outline: 1.5px solid #00d2ff;
                        box-shadow: 0 0 8px #00d2ff;
                    }
                    .tictactoe-btn.ok {
                        color: #78a4f4;
                        font-weight: bold;
                        font-size: 11px;
                        width: 24px;
                        height: 24px;
                        border-radius: 50%;
                        border: 1.5px solid #78a4f4;
                        text-align: center;
                        line-height: 24px;
                        padding: 0;
                        box-sizing: border-box;
                    }
                    .tictactoe-btn.ok:hover, .tictactoe-btn.ok.active {
                        background: linear-gradient(135deg, #e02bf5, #00d2ff);
                        color: #ffffff;
                        border-color: transparent;
                        box-shadow: 0 0 8px #e02bf5;
                    }
                    .tictactoe-overlay {
                        position: absolute;
                        top: 0; left: 0;
                        width: 100%; height: 100%;
                        background-color: rgba(0, 0, 0, 0.6);
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        border-radius: 10px;
                        z-index: 20;
                        opacity: 0;
                        pointer-events: none;
                        transition: opacity 0.3s ease;
                    }
                    .tictactoe-overlay.show {
                        opacity: 1;
                        pointer-events: auto;
                    }
                    .tictactoe-banner {
                        width: 100%;
                        background-color: rgba(255,255,255,0.9);
                        color: #8b3cfc;
                        font-size: 24px;
                        font-weight: bold;
                        text-align: center;
                        padding: 10px 0;
                        box-shadow: 0 4px 10px rgba(0,0,0,0.3);
                        transform: translateY(10px);
                        transition: transform 0.3s ease;
                    }
                    .tictactoe-overlay.show .tictactoe-banner {
                        transform: translateY(0);
                    }
                    .tictactoe-win-line {
                        position: absolute;
                        top: 0; left: 0;
                        width: 100%; height: 100%;
                        pointer-events: none;
                        z-index: 15;
                    }
                </style>
                <div class="tictactoe-grid-wrapper">
                    <div class="tictactoe-grid">
                        <div class="tictactoe-cell" data-index="0"></div>
                        <div class="tictactoe-cell" data-index="1"></div>
                        <div class="tictactoe-cell" data-index="2"></div>
                        <div class="tictactoe-cell" data-index="3"></div>
                        <div class="tictactoe-cell" data-index="4"></div>
                        <div class="tictactoe-cell" data-index="5"></div>
                        <div class="tictactoe-cell" data-index="6"></div>
                        <div class="tictactoe-cell" data-index="7"></div>
                        <div class="tictactoe-cell" data-index="8"></div>
                    </div>
                    <svg class="tictactoe-win-line" viewBox="0 0 100 100"></svg>
                    <div class="tictactoe-overlay">
                        <div class="tictactoe-banner">You Win !</div>
                    </div>
                </div>
                <div class="tictactoe-controls">
                    <button class="tictactoe-btn arrow btn-left">
                        <svg viewBox="0 0 24 24"><path d="M20,9H8v-4L2,12l6,7v-4h12V9z"/></svg>
                    </button>
                    <button class="tictactoe-btn arrow btn-right">
                        <svg viewBox="0 0 24 24"><path d="M4,9h12v-4l6,7l-6,7v-4H4V9z"/></svg>
                    </button>
                    <button class="tictactoe-btn ok btn-ok">OK</button>
                </div>
            </div>
        `;

        this.grid = Array(9).fill(null);
        this.selectedIndex = 4;
        this.status = "playing";
        this.winningCombo = null;

        this.initEvents();
        this.renderBoard();
    }

    initEvents() {
        const cells = this.element.querySelectorAll(".tictactoe-cell");
        cells.forEach(cell => {
            cell.addEventListener("click", () => {
                const idx = parseInt(cell.getAttribute("data-index"));
                if (this.status !== "playing") { this.reset(); return; }
                this.selectedIndex = idx;
                this.select();
            });
        });

        const btnLeft = this.element.querySelector(".btn-left");
        const btnRight = this.element.querySelector(".btn-right");
        const btnOk = this.element.querySelector(".btn-ok");

        btnLeft.addEventListener("click", () => {
            if (this.status !== "playing") { this.reset(); return; }
            this.moveLeft();
            this.triggerButtonAnimation(btnLeft);
        });

        btnRight.addEventListener("click", () => {
            if (this.status !== "playing") { this.reset(); return; }
            this.moveRight();
            this.triggerButtonAnimation(btnRight);
        });

        btnOk.addEventListener("click", () => {
            this.triggerButtonAnimation(btnOk);
            if (this.status !== "playing") { this.reset(); return; }
            this.select();
        });

        this.element.querySelector(".tictactoe-overlay").addEventListener("click", () => { this.reset(); });

        this.keyDownHandler = (e) => {
            if (!document.body.contains(this.element)) {
                document.removeEventListener("keydown", this.keyDownHandler);
                return;
            }
            if (e.keyCode === 37) {
                e.preventDefault();
                if (this.status !== "playing") { this.reset(); return; }
                this.moveLeft(); this.triggerButtonAnimation(btnLeft);
            } else if (e.keyCode === 39) {
                e.preventDefault();
                if (this.status !== "playing") { this.reset(); return; }
                this.moveRight(); this.triggerButtonAnimation(btnRight);
            } else if (e.keyCode === 13 || e.keyCode === 32) {
                e.preventDefault();
                this.triggerButtonAnimation(btnOk);
                if (this.status !== "playing") { this.reset(); return; }
                this.select();
            }
        };
        document.addEventListener("keydown", this.keyDownHandler);
    }

    triggerButtonAnimation(btn) {
        btn.classList.add("active");
        setTimeout(() => btn.classList.remove("active"), 200);
    }

    moveLeft() { this.selectedIndex = (this.selectedIndex - 1 + 9) % 9; this.renderBoard(); }
    moveRight() { this.selectedIndex = (this.selectedIndex + 1) % 9; this.renderBoard(); }

    select() {
        if (this.grid[this.selectedIndex] !== null) return;
        this.grid[this.selectedIndex] = "X";
        let check = this.checkWin(this.grid);
        if (check) { this.status = "win"; this.winningCombo = check.combination; this.renderBoard(); return; }
        if (this.grid.every(c => c !== null)) { this.status = "draw"; this.renderBoard(); return; }
        const computerMove = this.getComputerMove();
        if (computerMove !== null) this.grid[computerMove] = "O";
        check = this.checkWin(this.grid);
        if (check) { this.status = "lose"; this.winningCombo = check.combination; this.renderBoard(); return; }
        if (this.grid.every(c => c !== null)) { this.status = "draw"; this.renderBoard(); return; }
        this.renderBoard();
    }

    handleControl(cmd) {
        if (cmd === "left") { if (this.status !== "playing") { this.reset(); return; } this.moveLeft(); this.triggerButtonAnimation(this.element.querySelector(".btn-left")); }
        else if (cmd === "right") { if (this.status !== "playing") { this.reset(); return; } this.moveRight(); this.triggerButtonAnimation(this.element.querySelector(".btn-right")); }
        else if (cmd === "ok") { this.triggerButtonAnimation(this.element.querySelector(".btn-ok")); if (this.status !== "playing") { this.reset(); return; } this.select(); }
        else if (cmd === "reset") { this.reset(); }
    }

    reset() { this.grid = Array(9).fill(null); this.selectedIndex = 4; this.status = "playing"; this.winningCombo = null; this.renderBoard(); }

    checkWin(grid) {
        const combos = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
        for (let combo of combos) {
            if (grid[combo[0]] && grid[combo[0]] === grid[combo[1]] && grid[combo[0]] === grid[combo[2]])
                return { winner: grid[combo[0]], combination: combo };
        }
        return null;
    }

    getComputerMove() {
        for (let i = 0; i < 9; i++) { if (this.grid[i] === null) { let t = [...this.grid]; t[i] = "O"; if (this.checkWin(t)) return i; } }
        for (let i = 0; i < 9; i++) { if (this.grid[i] === null) { let t = [...this.grid]; t[i] = "X"; if (this.checkWin(t)) return i; } }
        if (this.grid[4] === null) return 4;
        const corners = [0,2,6,8].filter(c => this.grid[c] === null);
        if (corners.length > 0) return corners[Math.floor(Math.random() * corners.length)];
        const sides = [1,3,5,7].filter(s => this.grid[s] === null);
        if (sides.length > 0) return sides[Math.floor(Math.random() * sides.length)];
        return null;
    }

    renderBoard() {
        const cells = this.element.querySelectorAll(".tictactoe-cell");
        cells.forEach((cell, idx) => {
            cell.classList.remove("selected", "winning-cell");
            if (idx === this.selectedIndex && this.status === "playing") cell.classList.add("selected");
            if (this.grid[idx] === "X") cell.innerHTML = `<div class="x-mark"><svg viewBox="0 0 24 24" width="100%" height="100%"><line x1="4" y1="4" x2="20" y2="20"/><line x1="20" y1="4" x2="4" y2="20"/></svg></div>`;
            else if (this.grid[idx] === "O") cell.innerHTML = `<div class="o-mark"><svg viewBox="0 0 24 24" width="100%" height="100%"><circle cx="12" cy="12" r="8"/></svg></div>`;
            else cell.innerHTML = "";
            if (this.winningCombo && this.winningCombo.includes(idx)) cell.classList.add("winning-cell");
        });
        const svgLine = this.element.querySelector(".tictactoe-win-line");
        svgLine.innerHTML = "";
        if (this.winningCombo) {
            const lc = this.getLineCoordinates(this.winningCombo);
            if (lc) {
                const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
                line.setAttribute("x1", lc.x1); line.setAttribute("y1", lc.y1);
                line.setAttribute("x2", lc.x2); line.setAttribute("y2", lc.y2);
                line.setAttribute("stroke", "#00f0ff"); line.setAttribute("stroke-width", "3.5");
                line.setAttribute("stroke-linecap", "round");
                line.setAttribute("filter", "drop-shadow(0 0 3px #00f0ff) drop-shadow(0 0 8px #00f0ff)");
                svgLine.appendChild(line);
            }
        }
        const overlay = this.element.querySelector(".tictactoe-overlay");
        const banner = this.element.querySelector(".tictactoe-banner");
        if (this.status !== "playing") {
            if (this.status === "win") { banner.innerText = "You Win !"; banner.style.color = "#904dfb"; }
            else if (this.status === "lose") { banner.innerText = "You Lose !"; banner.style.color = "#ff2a5f"; }
            else { banner.innerText = "Draw !"; banner.style.color = "#666"; }
            overlay.classList.add("show");
        } else { overlay.classList.remove("show"); }
    }

    getLineCoordinates(combo) {
        const c = {
            0:{x:16.6,y:16.6}, 1:{x:50,y:16.6}, 2:{x:83.3,y:16.6},
            3:{x:16.6,y:50},   4:{x:50,y:50},   5:{x:83.3,y:50},
            6:{x:16.6,y:83.3}, 7:{x:50,y:83.3}, 8:{x:83.3,y:83.3}
        };
        const p1 = c[combo[0]], p2 = c[combo[2]];
        if (p1 && p2) {
            const dx = p2.x-p1.x, dy = p2.y-p1.y, len = Math.sqrt(dx*dx+dy*dy);
            const px = (dx/len)*5, py = (dy/len)*5;
            return { x1: p1.x-px, y1: p1.y-py, x2: p2.x+px, y2: p2.y+py };
        }
        return null;
    }
}

// Register TicTacToe as a Dashboard Widget
widgets.push({
    id: "tictactoe",
    name: "Tic Tac Toe",
    property: {},
    create: function() {
        return '<div class="tictactoe-box" style="width:100%;height:100%;"></div>';
    },
    render: function() {
        if (!this.gameObj) {
            this.gameObj = new TicTacToe(this.element.querySelector("article .tictactoe-box"));
        }
        if (this.value !== null && this.value !== undefined) {
            this.gameObj.handleControl(this.value.toString().toLowerCase().trim());
            this.value = null;
        }
    },
    toolbox: function() {
        this.source = "tictactoe";
    }
});
