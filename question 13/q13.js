function start() {
  let w = 0;
  let i = setInterval(() => {
    w++;
    document.getElementById("bar").style.width = w + "%";
    if (w === 100) clearInterval(i);
  }, 50);
}
