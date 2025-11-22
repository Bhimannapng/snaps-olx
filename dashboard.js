const IMGBB_KEY = "6ee41b2a8f54a6107c583771dc0861b7";

let currentUser = null;

auth.onAuthStateChanged(user => {
    if (!user) {
        window.location.href = "index.html";
        return;
    }

    currentUser = user;
    document.getElementById("userEmail").textContent = user.email;

    loadMyItems();
});

async function uploadItem() {
    if (!currentUser) return alert("Login again");

    const name = itemName.value.trim();
    const price = itemPrice.value.trim();
    const mobile = document.getElementById("itemMobile").value;
    const desc = itemDesc.value.trim();
    const file = itemImage.files[0];

    if (!name || !price || !desc || !file) return alert("Fill all fields");

    const formData = new FormData();
    formData.append("image", file);

    const res = await fetch(`https://api.imgbb.com/1/upload?key=${IMGBB_KEY}`, {
        method: "POST",
        body: formData
    });

    const json = await res.json();
    if (!json.success) return alert("Image upload failed");

    db.collection("items").add({
        name,
        price,
        desc,
        img: json.data.url,
        postedBy: currentUser.uid,
        createdAt: firebase.firestore.FieldValue.serverTimestamp()
    });

    itemName.value = "";
    itemPrice.value = "";
    itemDesc.value = "";
    itemImage.value = "";
}

function loadMyItems() {
    db.collection("items")
      .where("postedBy", "==", currentUser.uid)
      .orderBy("createdAt", "desc")
      .onSnapshot(snapshot => {
          const list = document.getElementById("myItemsList");
          list.innerHTML = "";

          snapshot.forEach(doc => {
              const item = doc.data();
              list.innerHTML += `
                <div class="item-card">
                  <img src="${item.img}">
                  <h3>${item.name}</h3>
                  <div class="price">₹ ${item.price}</div>
                  <p class="desc">${item.desc}</p>
                </div>
              `;
          });
      });
}
