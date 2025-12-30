function validateForm() {
  let nom = document.getElementById("nom").value;
  let email = document.getElementById("email").value;

  if (nom === "" || email === "") {
    alert("Tous les champs sont obligatoires");
    return false;
  }
  return true;
}
