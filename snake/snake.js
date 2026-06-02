class Snake {

  constructor() {
    this.body = [];
    this.body[0] = createVector(floor(w/2), floor(h/2));
    this.xdir = 0;
    this.ydir = 0;
  }

  getScore() {
    return this.body.length - 1;
  }

  setDir(x, y) {
    if (this.xdir === -x && x !== 0) return;
    if (this.ydir === -y && y !== 0) return;

    this.xdir = x;
    this.ydir = y;
  }

  update() {
    let head = this.body[this.body.length - 1].copy();

    head.x += this.xdir;
    head.y += this.ydir;

    this.body.push(head);

    this.body.shift();
  }

  grow() {
    let head = this.body[this.body.length - 1].copy();
    head.x += this.xdir;
    head.y += this.ydir;
    this.body.push(head);
  }

  endGame() {
    let head = this.body[this.body.length - 1];
    let x = head.x;
    let y = head.y;

    if (x > w - 1 || x < 0 || y > h - 1 || y < 0) {
       return true;
    }

    for (let i = 0; i < this.body.length - 1; i++) {
      let part = this.body[i];
      if (part.x === x && part.y === y) {
        if (this.xdir !== 0 || this.ydir !== 0) {
          return true;
        }
      }
    }
    return false;
  }

  eat(pos) {
    let head = this.body[this.body.length - 1];
    if (head.x === pos.x && head.y === pos.y) {
      this.grow();
      return true;
    }
    return false;
  }

  show() {
    for (let i = 0; i < this.body.length; i++) {
      fill(18, 142, 229); // Blue snake
      noStroke();
      rect(this.body[i].x, this.body[i].y, 1, 1);
    }
  }
}
