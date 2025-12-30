function filter() {
  let v = document.getElementById("search").value.toLowerCase();
  document.querySelectorAll("li").forEach(li => {
    li.style.display = li.innerText.toLowerCase().includes(v) ? "" : "none";
  });
}
