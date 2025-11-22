function loadAllItems() {
    const list = document.getElementById("allItemsList");
    list.innerHTML = "<p>Loading...</p>";

    db.collection("items")
      .orderBy("createdAt", "desc")
      .onSnapshot(snapshot => {
          list.innerHTML = "";

          snapshot.forEach(doc => {
              const item = doc.data();
              list.innerHTML += `
              <div class="item-card" onclick="openModal('${doc.id}')">
                  <img src="${item.img}">
                  <h3>${item.name}</h3>
                  <div class="price">₹ ${item.price}</div>
                  <p class="desc">${item.desc}</p>
                </div>
              `;
          });
      });
}

window.addEventListener("load", loadAllItems);
