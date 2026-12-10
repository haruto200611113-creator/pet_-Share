document.addEventListener("DOMContentLoaded", function () {

    loadLikedPets();

});


/* =====================================
   いいね一覧取得
===================================== */

async function loadLikedPets() {

    const petList = document.getElementById("petList");
    const loadingMessage = document.getElementById("loadingMessage");
    const errorMessage = document.getElementById("errorMessage");
    const resultCount = document.getElementById("resultCount");

    try {

        const response = await fetch("likes", {
            method: "GET"
        });

        if (response.status === 401) {
            alert("ログインしてください。");
            window.location.href = "login.html";
            return;
        }

        if (!response.ok) {
            throw new Error("一覧取得に失敗しました");
        }

        const result = await response.json();

        if (!result.success) {
            throw new Error("一覧取得に失敗しました");
        }

        loadingMessage.hidden = true;

        petList.innerHTML = "";

        resultCount.textContent = result.pets.length + " 件";

        if (result.pets.length === 0) {

            petList.innerHTML = `
                <p class="message">
                    まだいいねしたペットはいません。
                </p>
            `;

            return;
        }

        result.pets.forEach(function (pet) {

            createPetCard(pet);

        });

    } catch (error) {

        console.error("いいね一覧取得エラー:", error);

        loadingMessage.hidden = true;
        errorMessage.hidden = false;

    }

}


/* =====================================
   ペットカード作成
===================================== */

function createPetCard(pet) {

    const petList = document.getElementById("petList");

    const card = document.createElement("article");
    card.className = "pet-card";
    card.dataset.petId = pet.petId;

    const imageArea = document.createElement("div");
    imageArea.className = "pet-image-area";

    const image = document.createElement("img");
    image.className = "pet-image";
    image.src = pet.petImage || "";
    image.alt = pet.petName || "ペット画像";

    const likeButton = document.createElement("button");
    likeButton.className = "like-button";
    likeButton.type = "button";
    likeButton.textContent = "♥";
    likeButton.setAttribute("aria-label", "いいねを解除");

    likeButton.addEventListener("click", function () {
        removeLike(pet.petId, card, likeButton);
    });

    imageArea.appendChild(image);
    imageArea.appendChild(likeButton);

    const info = document.createElement("div");
    info.className = "pet-info";

    const name = document.createElement("h3");
    name.className = "pet-name";
    name.textContent = pet.petName || "名前未設定";

    const type = document.createElement("p");
    type.className = "pet-detail";
    type.textContent = "種類：" + (pet.petType || "未設定");

    info.appendChild(name);
    info.appendChild(type);

    card.appendChild(imageArea);
    card.appendChild(info);

    petList.appendChild(card);

}


/* =====================================
   いいね解除
===================================== */

async function removeLike(petId, card, button) {

    button.disabled = true;

    try {

        const params = new URLSearchParams();

        params.append("petId", petId);
        params.append("liked", "false");

        const response = await fetch("like", {

            method: "POST",

            headers: {
                "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8"
            },

            body: params.toString()

        });

        if (response.status === 401) {
            alert("ログインしてください。");
            window.location.href = "login.html";
            return;
        }

        const result = await response.json();

        if (!response.ok || !result.success) {
            throw new Error("いいね解除に失敗しました");
        }

        // 解除成功後にカードを削除
        card.remove();

        // 件数を更新
        const remainingCards = document.querySelectorAll(".pet-card").length;

        document.getElementById("resultCount").textContent =
            remainingCards + " 件";

        // 0件になった場合
        if (remainingCards === 0) {

            document.getElementById("petList").innerHTML = `
                <p class="message">
                    まだいいねしたペットはいません。
                </p>
            `;

        }

    } catch (error) {

        console.error("いいね解除エラー:", error);

        alert("いいねの解除に失敗しました。");

        button.disabled = false;

    }

}