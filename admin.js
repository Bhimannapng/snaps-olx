window.addEventListener("load", () => {
    if (localStorage.getItem("isAdmin") !== "true") {
        alert("Admin login required");
        return (window.location.href = "index.html");
    }

    loadAdminItems();
});

function loadAdminItems() {
    const list = document.getElementById("adminItemsList");
    list.innerHTML = "<p>Loading...</p>";

    db.collection("items")
      .orderBy("createdAt", "desc")
      .onSnapshot(snapshot => {
          list.innerHTML = "";

          snapshot.forEach(doc => {
              const item = doc.data();
              list.innerHTML += `
                <div class="item-card">
                  <img src="${item.img}">
                  <h3>${item.name}</h3>
                  <div class="price">₹ ${item.price}</div>
                  <p class="desc">${item.desc}</p>
                  <button class="delete-btn" onclick="deleteItem('${doc.id}')">Delete</button>
                </div>
              `;
          });
      });
}

function deleteItem(id) {
    if (!confirm("Delete item?")) return;
    db.collection("items").doc(id).delete();
}

function adminLogout() {
    localStorage.removeItem("isAdmin");
    logout();
}
