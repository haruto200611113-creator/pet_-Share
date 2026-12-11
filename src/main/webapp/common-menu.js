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
                <a href="pet-share-select.jsp" class="menu-item">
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
                <button type="button" id="commonMenuLogoutButton"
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
       共通ログアウト確認モーダル
       個別画面に専用モーダルがない場合も、
       window.confirm ではなく同じデザインを表示する
    ----------------------------------------------- */
    function showCommonLogoutModal() {
        let modal = document.getElementById("commonLogoutModal");

        if (!modal) {
            modal = document.createElement("div");
            modal.id = "commonLogoutModal";
            modal.innerHTML = `
                <div class="common-logout-dialog" role="dialog" aria-modal="true" aria-labelledby="commonLogoutMessage">
                    <p id="commonLogoutMessage">ログアウトしますか？</p>
                    <div class="common-logout-actions">
                        <button type="button" id="commonLogoutYes">はい</button>
                        <button type="button" id="commonLogoutNo">いいえ</button>
                    </div>
                </div>
            `;
            document.body.appendChild(modal);

            const style = document.createElement("style");
            style.id = "commonLogoutModalStyle";
            style.textContent = `
                #commonLogoutModal {
                    position: fixed; inset: 0; z-index: 10010;
                    display: none; align-items: center; justify-content: center;
                    padding: 20px; background: rgba(0,0,0,.38);
                }
                #commonLogoutModal .common-logout-dialog {
                    box-sizing: border-box; width: min(100%, 400px);
                    padding: 32px 28px; border-radius: 16px;
                    background: #fff; text-align: center;
                    box-shadow: 0 6px 25px rgba(0,0,0,.18);
                    animation: commonLogoutFade .2s ease;
                }
                #commonLogoutMessage {
                    margin: 0 0 28px; color: #4b3b33;
                    font-size: 20px; font-weight: 600;
                }
                .common-logout-actions { display: flex; gap: 12px; justify-content: center; }
                .common-logout-actions button {
                    width: 130px; height: 46px; border: 0; border-radius: 10px;
                    font: inherit; font-size: 14px; font-weight: 700; cursor: pointer;
                }
                #commonLogoutYes { background: #eb9a6d; color: #fff; }
                #commonLogoutNo { background: #eee8e3; color: #4b3b33; }
                @keyframes commonLogoutFade {
                    from { opacity: 0; transform: scale(.95); }
                    to { opacity: 1; transform: scale(1); }
                }
            `;
            document.head.appendChild(style);

            document.getElementById("commonLogoutYes").addEventListener("click", function () {
                sessionStorage.clear();
                window.location.href = "login.html";
            });
            document.getElementById("commonLogoutNo").addEventListener("click", function () {
                modal.style.display = "none";
            });
            modal.addEventListener("click", function (event) {
                if (event.target === modal) modal.style.display = "none";
            });
        }

        modal.style.display = "flex";
        document.getElementById("commonLogoutNo").focus();
    }

    /* -----------------------------------------------
       ログアウト
       既存の専用モーダルがある画面はそれを利用し、
       ない画面は共通モーダルを生成して表示
    ----------------------------------------------- */
    const logoutButton = sideMenu.querySelector("#commonMenuLogoutButton");

    if (logoutButton) {
        logoutButton.addEventListener("click", function () {
            closeMenu();

            if (typeof window.showLogoutConfirm === "function") {
                window.showLogoutConfirm();
            } else {
                showCommonLogoutModal();
            }
        });
    }

});
