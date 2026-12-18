// The water layer spans the shoreline from the left edge to the cliff.
const sprite = [
  "..............xxxx..............",
  ".............xrrrrx.............",
  ".............xwwwwxx............",
  ".............xxdddx.............",
  ".............xoxxx..............",
  "............xooxdd....xx........",
  "...........xooodddddddx.........",
  "...........xdod......xdx........",
  "...........xdddddd...xrrxx......",
  ".....xxxxxxdddddddxxrrrrrrxx....",
  "....xwwwwwwxxxxxddrrrrwwwwwwxxx.",
  "...xrrrrrrrrrrrrddwwwwwwwwwxxx..",
  "..xddddddddddddddddddddddxxx....",
  "....xxwwwwwwwwwwwwwwwwxxx.......",
  "......xxxxxxxxxxxxxxxx..........",
];

const colors:Record<string,string> = {
  x:"#14152d", d:"#333353", o:"#ff922c", r:"#f33347", w:"#f6fdff",
};

// Cache the pixels together so subpixel motion never opens seams between them.
function makeSprite() {
  const image = document.createElement("canvas");
  image.width = 32;
  image.height = sprite.length;
  const brush = image.getContext("2d")!;
  sprite.forEach((row, y) => {
    [...row].forEach((key, x) => {
      if (key === ".") return;
      brush.fillStyle = colors[key];
      brush.fillRect(x, y, 1, 1);
    });
  });
  return image;
}

export function createJetSki(ctx: CanvasRenderingContext2D) {
  const image = makeSprite();
  const surface = (x: number) => 24 + Math.sin(x * .047) * 1.2;
  ctx.setTransform(3, 0, 0, 3, 0, 0);
  ctx.imageSmoothingEnabled = false;

  return (t: number, mobile: boolean, night: boolean) => {
    // The whole hull starts beyond the left edge, including on narrow screens.
    const start = mobile ? 319 : -36;
    const speed = mobile ? 30 : 45;
    const x = start + ((t * speed + (mobile ? 61 : 200)) % (578 - start));
    const y = surface(x) + .43 * Math.sin(t * 6);
    ctx.clearRect(0, 0, 500, 68);
    ctx.save();
    ctx.translate(x, y);

    // Two thin wakes spreading from the stern. Older foam stays on the water.
    ctx.fillStyle = night ? "#a7dafa" : "#f4ffff";
    for (let i = 0; i < 44; i++) {
      const age = (i / 44 + t * speed / 64) % 1;
      const dx = 5 - age * 64;
      const dy = surface(x + dx) - y;
      ctx.globalAlpha = .88 * (1 - age);
      ctx.fillRect(dx, dy + age * 5, 4, .85);
      ctx.fillRect(dx, dy - age * 3, 3, .65);
    }
    for (let i = 0; i < 14; i++) {
      const age = (i / 14 + t * 1.65) % 1;
      ctx.globalAlpha = 1 - age;
      ctx.fillRect(6 - age * 24, -age * (1-age) * (12 + i%5*3), 1.6, 1);
    }

    ctx.globalAlpha = 1;
    ctx.fillStyle = "#16284988";
    ctx.fillRect(5, 0, 21, 1.5);
    ctx.drawImage(image, 0, -image.height);
    if (night) {
      ctx.fillStyle = "#fff7ac";
      ctx.fillRect(26, -5, 3, 2);
      ctx.fillStyle = "#fff7ac99";
      ctx.fillRect(26, 3, 3, 1);
    }
    ctx.restore();
  };
}
