/* =====================================================
   Pet Share 共通ハンバーガーメニュー
   ログイン・新規登録画面以外で共通利用
===================================================== */

document.addEventListener("DOMContentLoaded", function () {

    /* -----------------------------------------------
       ハンバーガーボタンを取得・生成
    ----------------------------------------------- */
    let menuButton = document.getElementById("menuButton");

    if (!menuButton) {
        menuButton = document.createElement("button");
        menuButton.type = "button";
        menuButton.id = "menuButton";
        menuButton.className = "menu-button";
        menuButton.setAttribute("aria-label", "メニューを開く");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.textContent = "☰";
    }

    /* ボタンをヘッダー内に統一。ヘッダーがない画面は右上に固定 */
    const header = document.querySelector("header");

    if (header) {
        if (!header.contains(menuButton)) {
            header.appendChild(menuButton);
        }
        menuButton.classList.remove("menu-button-floating");
    } else {
        if (!menuButton.isConnected) {
            document.body.appendChild(menuButton);
        }
        menuButton.classList.add("menu-button-floating");
    }

    /* -----------------------------------------------
       背景オーバーレイ
    ----------------------------------------------- */
    let menuOverlay = document.getElementById("menuOverlay");

    if (!menuOverlay) {
        menuOverlay = document.createElement("div");
        menuOverlay.id = "menuOverlay";
        menuOverlay.className = "menu-overlay";
    }
    document.body.appendChild(menuOverlay);

    /* -----------------------------------------------
       既存のサイドメニューがあれば置き換え、
       全ページで同じメニューを表示
    ----------------------------------------------- */
    const oldMenu = document.getElementById("sideMenu");
    if (oldMenu) oldMenu.remove();

    const sideMenu = document.createElement("aside");
    sideMenu.id = "sideMenu";
    sideMenu.className = "side-menu";

    sideMenu.innerHTML = `
        <div class="side-menu-header">
            <h2 class="side-menu-title">メニュー</h2>
            <button type="button" id="closeMenuButton"
                    class="close-menu-button"
                    aria-label="メニューを閉じる">×</button>
        </div>

        <div class="menu-content">
            <div class="menu-section">
                <h3>アカウント</h3>
                <a href="mypage.jsp" class="menu-item">
                    <span class="menu-icon">👤</span><span>マイページ</span>
                </a>
                <a href="profile-edit.html" class="menu-item">
                    <span class="menu-icon">✏️</span><span>プロフィール編集</span>
                </a>
                <a href="likes.html" class="menu-item">
                    <span class="menu-icon">❤️</span><span>いいねしたペット</span>
                </a>
            </div>

            <div class="menu-section">
                <h3>ペットシェア</h3>
                <a href="pet-share.html" class="menu-item">
                    <span class="menu-icon">🐾</span><span>ペットをシェアする</span>
                </a>
                <a href="share-request-my-list.html" class="menu-item">
                    <span class="menu-icon">📅</span><span>申し込み状況</span>
                </a>
                <a href="coming-soon.html?feature=chat" class="menu-item">
                    <span class="menu-icon">💬</span><span>チャット</span>
                </a>
            </div>

            <div class="menu-section">
                <h3>サポート</h3>
                <a href="faq.html" class="menu-item">
                    <span class="menu-icon">❓</span><span>よくある質問</span>
                </a>
                <a href="terms.html" class="menu-item">
                    <span class="menu-icon">📖</span><span>利用規約</span>
                </a>
                <a href="privacy.html" class="menu-item">
                    <span class="menu-icon">🔒</span><span>プライバシーポリシー</span>
                </a>
                <a href="contact.html" class="menu-item">
                    <span class="menu-icon">📩</span><span>お問い合わせ</span>
                </a>
            </div>

            <div class="menu-section">
                <h3>その他</h3>
                <a href="settings.html" class="menu-item">
                    <span class="menu-icon">⚙️</span><span>設定</span>
                </a>
                <button type="button" id="logoutButton"
                        class="menu-item menu-button-item">
                    <span class="menu-icon">🚪</span><span>ログアウト</span>
                </button>
            </div>
        </div>
    `;

    document.body.appendChild(sideMenu);

    /* 現在のページを強調表示 */
    const currentPage = window.location.pathname.split("/").pop();
    sideMenu.querySelectorAll(".menu-item[href]").forEach(function (item) {
        const itemPage = item.getAttribute("href").split("?")[0];
        if (itemPage === currentPage) item.classList.add("active");
    });

    /* -----------------------------------------------
       開閉処理
    ----------------------------------------------- */
    function openMenu() {
        sideMenu.classList.add("show");
        menuOverlay.classList.add("show");
        document.body.classList.add("menu-open");
        document.body.style.overflow = "hidden";
        menuButton.setAttribute("aria-expanded", "true");
    }

    function closeMenu() {
        sideMenu.classList.remove("show");
        menuOverlay.classList.remove("show");
        document.body.classList.remove("menu-open");
        document.body.style.overflow = "";
        menuButton.setAttribute("aria-expanded", "false");
    }

    menuButton.addEventListener("click", openMenu);
    document.getElementById("closeMenuButton").addEventListener("click", closeMenu);
    menuOverlay.addEventListener("click", closeMenu);

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") closeMenu();
    });

    /* -----------------------------------------------
       ログアウト
       確認モーダルがある画面ではそれを使用し、
       ない画面では標準確認ダイアログを使用
    ----------------------------------------------- */
    const logoutButton = document.getElementById("logoutButton");

    if (logoutButton) {
        logoutButton.addEventListener("click", function () {
            closeMenu();

            if (typeof window.showLogoutConfirm === "function") {
                window.showLogoutConfirm();
                return;
            }

            if (window.confirm("ログアウトしますか？")) {
                sessionStorage.clear();
                window.location.href = "login.html";
            }
        });
    }

});
