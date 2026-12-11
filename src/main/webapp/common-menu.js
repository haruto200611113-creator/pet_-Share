/* =====================================================
   Pet Share
   共通ハンバーガーメニュー
===================================================== */

document.addEventListener("DOMContentLoaded", function () {

    /* =================================================
       ハンバーガーボタン取得・生成
    ================================================= */

    let menuButton = document.getElementById("menuButton");

    if (!menuButton) {

        menuButton = document.createElement("button");

        menuButton.type = "button";
        menuButton.id = "menuButton";
        menuButton.className = "menu-button";
        menuButton.setAttribute("aria-label", "メニューを開く");
        menuButton.textContent = "☰";

        const header = document.querySelector("header");

        if (header) {
            header.appendChild(menuButton);
        } else {
            document.body.appendChild(menuButton);
        }

    }


    /* =================================================
       背景オーバーレイ取得・生成
    ================================================= */

    let menuOverlay = document.getElementById("menuOverlay");

    if (!menuOverlay) {

        menuOverlay = document.createElement("div");

        menuOverlay.id = "menuOverlay";
        menuOverlay.className = "menu-overlay";

        document.body.appendChild(menuOverlay);

    }


    /* =================================================
       古いサイドメニューを削除
    ================================================= */

    const oldMenu = document.getElementById("sideMenu");

    if (oldMenu) {
        oldMenu.remove();
    }


    /* =================================================
       共通サイドメニュー生成
    ================================================= */

    const sideMenu = document.createElement("aside");

    sideMenu.id = "sideMenu";
    sideMenu.className = "side-menu";

    sideMenu.innerHTML = `

        <div class="side-menu-header">

            <h2 class="side-menu-title">
                メニュー
            </h2>

            <button
                type="button"
                id="closeMenuButton"
                class="close-menu-button"
                aria-label="メニューを閉じる">
                ×
            </button>

        </div>


        <div class="menu-content">


            <!-- アカウント -->

            <div class="menu-section">

                <h3>アカウント</h3>

                <a href="mypage.jsp" class="menu-item">
                    <span class="menu-icon">👤</span>
                    <span>マイページ</span>
                </a>

                <a href="profile-edit.html" class="menu-item">
                    <span class="menu-icon">✏️</span>
                    <span>プロフィール編集</span>
                </a>

                <a href="my-posts.html" class="menu-item">
                    <span class="menu-icon">📋</span>
                    <span>自分の投稿</span>
                </a>

                <a href="likes.html" class="menu-item">
                    <span class="menu-icon">❤️</span>
                    <span>いいねしたペット</span>
                </a>

            </div>


            <!-- ペットシェア -->

            <div class="menu-section">

                <h3>ペットシェア</h3>

                <a href="share-history.html" class="menu-item">
                    <span class="menu-icon">🐾</span>
                    <span>シェア履歴</span>
                </a>

                <a href="application-status.html" class="menu-item">
                    <span class="menu-icon">📅</span>
                    <span>申し込み状況</span>
                </a>

                <a href="coming-soon.html?feature=chat" class="menu-item">
                    <span class="menu-icon">💬</span>
                    <span>チャット</span>
                </a>

            </div>


            <!-- サポート -->

            <div class="menu-section">

                <h3>サポート</h3>

                <a href="faq.html" class="menu-item">
                    <span class="menu-icon">❓</span>
                    <span>よくある質問</span>
                </a>

                <a href="terms.html" class="menu-item">
                    <span class="menu-icon">📖</span>
                    <span>利用規約</span>
                </a>

                <a href="privacy.html" class="menu-item">
                    <span class="menu-icon">🔒</span>
                    <span>プライバシーポリシー</span>
                </a>

                <a href="contact.html" class="menu-item">
                    <span class="menu-icon">📩</span>
                    <span>お問い合わせ</span>
                </a>

            </div>


            <!-- その他 -->

            <div class="menu-section">

                <h3>その他</h3>

                <a href="settings.html" class="menu-item">
                    <span class="menu-icon">⚙️</span>
                    <span>設定</span>
                </a>

                <button
                    type="button"
                    id="logoutButton"
                    class="menu-item menu-button-item">

                    <span class="menu-icon">🚪</span>
                    <span>ログアウト</span>

                </button>

            </div>


        </div>

    `;


    document.body.appendChild(sideMenu);


    /* =================================================
       現在のページを強調表示
    ================================================= */

    const currentPage =
        window.location.pathname.split("/").pop();

    sideMenu.querySelectorAll(".menu-item[href]").forEach(function (item) {

        const itemPage =
            item.getAttribute("href").split("?")[0];

        if (itemPage === currentPage) {

            item.classList.add("active");

        }

    });


    /* =================================================
       メニューを開く
    ================================================= */

    function openMenu() {

        sideMenu.classList.add("show");

        menuOverlay.classList.add("show");

        document.body.classList.add("menu-open");

        document.body.style.overflow = "hidden";

        menuButton.setAttribute("aria-expanded", "true");

    }


    /* =================================================
       メニューを閉じる
    ================================================= */

    function closeMenu() {

        sideMenu.classList.remove("show");

        menuOverlay.classList.remove("show");

        document.body.classList.remove("menu-open");

        document.body.style.overflow = "";

        menuButton.setAttribute("aria-expanded", "false");

    }


    /* =================================================
       ハンバーガーボタン
    ================================================= */

    menuButton.addEventListener("click", function () {

        openMenu();

    });


    /* =================================================
       閉じるボタン
    ================================================= */

    const closeMenuButton =
        document.getElementById("closeMenuButton");

    closeMenuButton.addEventListener("click", function () {

        closeMenu();

    });


    /* =================================================
       背景クリック
    ================================================= */

    menuOverlay.addEventListener("click", function () {

        closeMenu();

    });


    /* =================================================
       ESCキー
    ================================================= */

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            closeMenu();

        }

    });


    /* =================================================
       ログアウト
    ================================================= */

  const logoutButton = document.getElementById("logoutButton");

if (logoutButton) {

    logoutButton.addEventListener("click", function () {

        sideMenu.classList.remove("show");
        menuOverlay.classList.remove("show");

        document.body.classList.remove("menu-open");
        document.body.style.overflow = "";

        if (typeof window.showLogoutConfirm === "function") {

            window.showLogoutConfirm();

        } else {

            console.error("showLogoutConfirm が見つかりません。");

        }

    });

}

});