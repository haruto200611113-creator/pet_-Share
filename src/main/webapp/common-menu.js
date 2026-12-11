/* =====================================================
   Pet Share
   共通ハンバーガーメニュー
   全ページ共通管理
===================================================== */

document.addEventListener("DOMContentLoaded", function () {

    /* ========================================
       二重生成防止
    ======================================== */

    if (document.getElementById("sideMenu")) {
        return;
    }


    /* ========================================
       ハンバーガーボタン生成
    ======================================== */

    const menuButton = document.createElement("button");

    menuButton.type = "button";
    menuButton.id = "menuButton";
    menuButton.className = "menu-button";
    menuButton.setAttribute("aria-label", "メニューを開く");
    menuButton.innerHTML = "☰";


    /* ========================================
       背景オーバーレイ生成
    ======================================== */

    const menuOverlay = document.createElement("div");

    menuOverlay.id = "menuOverlay";
    menuOverlay.className = "menu-overlay";


    /* ========================================
       サイドメニュー生成
    ======================================== */

    const sideMenu = document.createElement("aside");

    sideMenu.id = "sideMenu";
    sideMenu.className = "side-menu";


    /* ========================================
       メニュー内容
    ======================================== */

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


            <!-- ====================================
                 アカウント
            ===================================== -->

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


            <!-- ====================================
                 ペットシェア
            ===================================== -->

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


            <!-- ====================================
                 サポート
            ===================================== -->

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


            <!-- ====================================
                 その他
            ===================================== -->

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


    /* ========================================
       HTMLへ追加
    ======================================== */

    document.body.appendChild(menuOverlay);
    document.body.appendChild(sideMenu);


    /* ========================================
       ハンバーガーボタンの配置
    ======================================== */

    const pageHeader = document.querySelector(
        ".header, .page-header"
    );

    const pageTitle = document.querySelector("h1");

    if (pageHeader && pageTitle) {

        if (pageHeader.classList.contains("page-header")) {

            const wrapper = document.createElement("div");

            wrapper.className = "page-title-with-menu";

            pageHeader.insertBefore(wrapper, pageTitle);

            wrapper.appendChild(pageTitle);
            wrapper.appendChild(menuButton);

        } else {

            pageHeader.appendChild(menuButton);

        }

    } else {

        document.body.appendChild(menuButton);

    }


    /* ========================================
       現在のページを選択状態にする
    ======================================== */

    const currentPage = location.pathname.split("/").pop();

    sideMenu.querySelectorAll(".menu-item[href]").forEach(item => {

        const linkPage = item.getAttribute("href").split("?")[0];

        if (linkPage === currentPage) {
            item.classList.add("active");
        }

    });


    /* ========================================
       メニュー開閉
    ======================================== */

    const closeMenuButton = document.getElementById(
        "closeMenuButton"
    );


    function openMenu() {

        sideMenu.classList.add("show");
        menuOverlay.classList.add("show");

        document.body.classList.add("menu-open");
        document.body.style.overflow = "hidden";

    }


    function closeMenu() {

        sideMenu.classList.remove("show");
        menuOverlay.classList.remove("show");

        document.body.classList.remove("menu-open");
        document.body.style.overflow = "";

    }


    /* ========================================
       ボタン操作
    ======================================== */

    menuButton.addEventListener("click", openMenu);

    closeMenuButton.addEventListener("click", closeMenu);

    menuOverlay.addEventListener("click", closeMenu);


    /* ========================================
       ESCキー
    ======================================== */

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {
            closeMenu();
        }

    });


    /* ========================================
       ログアウト
    ======================================== */

    const logoutButton = document.getElementById("logoutButton");

    logoutButton.addEventListener("click", function () {

        if (typeof window.showLogoutConfirm === "function") {

            window.showLogoutConfirm();

            return;

        }

        const result = confirm("ログアウトしますか？");

        if (!result) {
            return;
        }

        sessionStorage.clear();

        window.location.href = "login.html";

    });

});