<%@ page language="java"
    contentType="text/html; charset=UTF-8"
    pageEncoding="UTF-8" %>

<%@ page import="com.petshare.User" %>
<%@ page import="com.petshare.PetDAO" %>
<%@ page import="com.petshare.Pet" %>
<%@ page import="java.util.List" %>

<%
    // セッションからログインユーザー情報を取得
    User loginUser = (User) session.getAttribute("loginUser");

    // ログインしていない場合はログイン画面へ戻す
    if (loginUser == null) {
        response.sendRedirect(
            request.getContextPath() + "/login.html"
        );
        return;
    }

        // =====================================
    // 累計いいね数取得
    // =====================================

    PetDAO petDAO = new PetDAO();

// 自分のペット全体の累計いいね数
int totalLikeCount =
    petDAO.getAccountLikeCount(loginUser.getAccountId());

// 自分が登録しているペット一覧
List<Pet> myPets =
    petDAO.findByAccountId(loginUser.getAccountId());

// 自分がいいねしたペット一覧
List<Pet> likedPets =
    petDAO.findLikedPets(loginUser.getAccountId());

// いいねしたペットの件数
int likedPetCount = likedPets.size();
    // シェア設定結果
    String shareSuccess =
        request.getParameter("shareSuccess");

    String shareStopSuccess =
        request.getParameter("shareStopSuccess");

    String shareError =
        request.getParameter("shareError");
%>


<%!
    // HTML特殊文字をエスケープする処理
    private String escapeHtml(String value) {

        if (value == null) {
            return "";
        }

        return value.replace("&", "&amp;")
                .replace("<", "&lt;")
                .replace(">", "&gt;")
                .replace("\"", "&quot;")
                .replace("'", "&#39;");
    }


    // 性別のDB値を画面表示用に変換
    private String displayGender(String gender) {

        if (gender == null ||
            gender.trim().isEmpty()) {

            return "未登録";
        }

        switch (gender.trim().toLowerCase()) {

            case "male":
                return "男性";

            case "female":
                return "女性";

            case "other":
                return "その他";

            case "undisclosed":
                return "回答しない";

            default:
                return gender;
        }
    }


    // 空欄を「未登録」として表示
    private String displayValue(String value) {

        return (
            value == null ||
            value.trim().isEmpty()
        )
        ? "未登録"
        : value;
    }


    // 会員ランクのDB値を画面表示用に変換
    private String displayUserRank(int userRank) {

        switch (userRank) {

            case 1:
                return "仮会員";

            case 2:
                return "本会員";

            default:
                return "未設定";
        }
    }
%>


<!DOCTYPE html>
<html lang="ja">

<head>

    <meta charset="UTF-8">

    <meta
        name="viewport"
        content="width=device-width, initial-scale=1.0"
    >

    <title>マイページ - ペットシェアアプリ</title>

    <link
        rel="stylesheet"
        href="mypage.css"
    >

    <link
        rel="stylesheet"
        href="common-menu.css"
    >

    <link
        rel="stylesheet"
        href="bottom-nav.css"
    >

</head>


<body>


<!-- ========================================
     シェア設定完了・エラーメッセージ
========================================= -->

<% if ("true".equals(shareStopSuccess)) { %>

    <div
        id="share-stop-success-message"
        class="change-complete-message"
    >
        シェアを停止しました
    </div>

<% } %>


<% if ("true".equals(shareSuccess)) { %>

    <div
        id="share-success-message"
        class="change-complete-message"
    >
        ペットのシェア設定が完了しました
    </div>

<% } %>


<% if (shareError != null && !shareError.isBlank()) { %>

    <div
        id="share-error-message"
        class="change-error-message"
    >
        <%= escapeHtml(shareError) %>
    </div>

<% } %>


<!-- ヘッダー -->
<header class="header">

    <button
        type="button"
        id="backButton"
        class="back-button"
        aria-label="ホームに戻る">
        ←
    </button>

    <h1>マイページ</h1>

    <button
        type="button"
        id="menuButton"
        class="menu-button"
        aria-label="メニューを開く">
        ☰
    </button>

</header>
 <!-- ========================================
     ハンバーガーメニュー
========================================= -->

<!-- メニューを開いたときの背景 -->
<div
    id="menuOverlay"
    class="menu-overlay">
</div>


<!-- サイドメニュー -->
<aside
    id="sideMenu"
    class="side-menu">

    <!-- メニューヘッダー -->
    <div class="side-menu-header">

        <h2>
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


    <!-- ========================================
         メニュー内容
    ========================================= -->

    <div class="menu-content">


        <!-- ====================================
             アカウント
        ===================================== -->

        <div class="menu-section">

            <h3>
                アカウント
            </h3>


            <!-- マイページ -->
            <a
                href="mypage.jsp"
                class="menu-item">

                <span class="menu-icon">
                    👤
                </span>

                <span>
                    マイページ
                </span>

            </a>


            <!-- プロフィール編集 -->
            <a
                href="profile-edit.html"
                class="menu-item">

                <span class="menu-icon">
                    ✏️
                </span>

                <span>
                    プロフィール編集
                </span>

            </a>


            <!-- 自分の投稿 -->
            <a
                href="my-posts.html"
                class="menu-item">

                <span class="menu-icon">
                    📋
                </span>

                <span>
                    自分の投稿
                </span>

            </a>


            <!-- いいねしたペット -->
            <a
                href="likes.html"
                class="menu-item">

                <span class="menu-icon">
                    ❤️
                </span>

                <span>
                    いいねしたペット
                </span>

            </a>

        </div>


        <!-- ====================================
             ペットシェア
        ===================================== -->

        <div class="menu-section">

            <h3>
                ペットシェア
            </h3>


            <!-- シェア履歴 -->
            <a
                href="share-history.html"
                class="menu-item">

                <span class="menu-icon">
                    🐾
                </span>

                <span>
                    シェア履歴
                </span>

            </a>


            <!-- 申し込み状況 -->
            <a
                href="application-status.html"
                class="menu-item">

                <span class="menu-icon">
                    📅
                </span>

                <span>
                    申し込み状況
                </span>

            </a>


            <!-- チャット -->
            <a
                href="coming-soon.html?feature=chat"
                class="menu-item">

                <span class="menu-icon">
                    💬
                </span>

                <span>
                    チャット
                </span>

            </a>

        </div>


        <!-- ====================================
             サポート
        ===================================== -->

        <div class="menu-section">

            <h3>
                サポート
            </h3>


            <!-- よくある質問 -->
            <a
                href="faq.html"
                class="menu-item">

                <span class="menu-icon">
                    ❓
                </span>

                <span>
                    よくある質問
                </span>

            </a>


            <!-- 利用規約 -->
            <a
                href="terms.html"
                class="menu-item">

                <span class="menu-icon">
                    📖
                </span>

                <span>
                    利用規約
                </span>

            </a>


            <!-- プライバシーポリシー -->
            <a
                href="privacy.html"
                class="menu-item">

                <span class="menu-icon">
                    🔒
                </span>

                <span>
                    プライバシーポリシー
                </span>

            </a>


            <!-- お問い合わせ -->
            <a
                href="contact.html"
                class="menu-item">

                <span class="menu-icon">
                    📩
                </span>

                <span>
                    お問い合わせ
                </span>

            </a>

        </div>


        <!-- ====================================
             その他
        ===================================== -->

        <div class="menu-section">

            <h3>
                その他
            </h3>


            <!-- 設定 -->
            <a
                href="settings.html"
                class="menu-item">

                <span class="menu-icon">
                    ⚙️
                </span>

                <span>
                    設定
                </span>

            </a>


            <!-- ログアウト -->
            <button
                type="button"
                id="logoutButton"
                class="menu-item menu-button-item">

                <span class="menu-icon">
                    🚪
                </span>

                <span>
                    ログアウト
                </span>

            </button>

        </div>

    </div>

</aside>
<!-- ========================================
     メイン
========================================= -->

<main class="main">


    <!-- ====================================
         プロフィール
    ===================================== -->

    <section class="profile-card">

        <!-- プロフィール画像 -->

        <div class="profile-icon">

            <img
                id="profileImage"
                src=""
                alt="プロフィール画像"
            >

            <span id="profileDefaultIcon">
                🐾
            </span>

        </div>


        <!-- プロフィール情報 -->

        <div class="profile-info">

            <h2
                id="userName"
                data-server-rendered="true"
            >
                <%= escapeHtml(
                    loginUser.getAccountName()
                ) %>
            </h2>


            <p
                id="userArea"
                data-server-rendered="true"
            >
                📍
                <%= escapeHtml(
                    loginUser.getPrefecture()
                ) %>
                <%= escapeHtml(
                    loginUser.getCity()
                ) %>
            </p>

        </div>


        <!-- プロフィール編集 -->

        <a
            href="profile-edit.html"
            class="edit-button"
        >
            編集
        </a>

       </section>


    <!-- ====================================
         自己紹介
    ==================================== -->

    <section class="section">

        <h2 class="section-title">
            自己紹介
        </h2>

        <div class="introduction-card">

            <p id="selfIntroductionDisplay">
                まだ自己紹介文がありません。
            </p>

        </div>

    </section>



    <!-- ====================================
         登録情報
    ==================================== -->

    <section class="section">

        <h2 class="section-title">
            登録情報
        </h2>


        <div class="registration-card">


            <div class="registration-row">

                <span class="registration-label">
                    アカウント名
                </span>

                <span class="registration-value">
                    <%= escapeHtml(
                        displayValue(
                            loginUser.getAccountName()
                        )
                    ) %>
                </span>

            </div>


            <div class="registration-row">

                <span class="registration-label">
                    会員ランク
                </span>

                <span class="registration-value">
                    <%= escapeHtml(
                        displayUserRank(
                            loginUser.getUserRank()
                        )
                    ) %>
                </span>

            </div>


            <div class="registration-row">

                <span class="registration-label">
                    メールアドレス
                </span>

                <span class="registration-value">
                    <%= escapeHtml(
                        displayValue(
                            loginUser.getEmail()
                        )
                    ) %>
                </span>

            </div>


            <div class="registration-row">

                <span class="registration-label">
                    氏名
                </span>

                <span class="registration-value">

                    <%= escapeHtml(
                        displayValue(
                            loginUser.getLastName()
                        )
                    ) %>

                    <%= escapeHtml(
                        displayValue(
                            loginUser.getFirstName()
                        )
                    ) %>

                </span>

            </div>


            <div class="registration-row">

                <span class="registration-label">
                    生年月日
                </span>

                <span class="registration-value">
                    <%= escapeHtml(
                        displayValue(
                            loginUser.getBirthDate()
                        )
                    ) %>
                </span>

            </div>


            <div class="registration-row">

                <span class="registration-label">
                    性別
                </span>

                <span class="registration-value">
                    <%= escapeHtml(
                        displayGender(
                            loginUser.getGender()
                        )
                    ) %>
                </span>

            </div>


            <div class="registration-row">

                <span class="registration-label">
                    電話番号
                </span>

                <span class="registration-value">
                    <%= escapeHtml(
                        displayValue(
                            loginUser.getPhone()
                        )
                    ) %>
                </span>

            </div>


            <div class="registration-row">

                <span class="registration-label">
                    郵便番号
                </span>

                <span class="registration-value">
                    <%= escapeHtml(
                        displayValue(
                            loginUser.getPostalCode()
                        )
                    ) %>
                </span>

            </div>


            <div class="registration-row">

                <span class="registration-label">
                    都道府県
                </span>

                <span class="registration-value">
                    <%= escapeHtml(
                        displayValue(
                            loginUser.getPrefecture()
                        )
                    ) %>
                </span>

            </div>


            <div class="registration-row">

                <span class="registration-label">
                    市区町村
                </span>

                <span class="registration-value">
                    <%= escapeHtml(
                        displayValue(
                            loginUser.getCity()
                        )
                    ) %>
                </span>

            </div>


            <div class="registration-row">

                <span class="registration-label">
                    番地
                </span>

                <span class="registration-value">
                    <%= escapeHtml(
                        displayValue(
                            loginUser.getAddress()
                        )
                    ) %>
                </span>

            </div>


            <div class="registration-row">

                <span class="registration-label">
                    建物名
                </span>

                <span class="registration-value">
                    <%= escapeHtml(
                        displayValue(
                            loginUser.getBuilding()
                        )
                    ) %>
                </span>

            </div>


        </div>

    </section>



    <!-- ====================================
         会員ランク
    ===================================== -->

<% if (loginUser.getUserRank() == 1) { %>

    <section class="section">

        <h2 class="section-title">
            会員ランク
        </h2>


        <div class="registration-card">

            <div class="registration-row">

                <span class="registration-label">
                    現在の会員ランク
                </span>

                <span class="registration-value">
                    仮会員
                </span>

            </div>


            <div
                style="text-align: center; padding: 20px 0;"
            >

                <a
                    href="membership-upgrade.html"
                    class="edit-button"
                >
                    本会員になる
                </a>

            </div>

        </div>

    </section>


<% } else if (loginUser.getUserRank() == 2) { %>

    <section class="section">

        <h2 class="section-title">
            会員ランク
        </h2>


        <div class="registration-card">

            <div class="registration-row">

                <span class="registration-label">
                    現在の会員ランク
                </span>

                <span class="registration-value">
                    本会員
                </span>

            </div>

        </div>

    </section>

<% } %>



<!-- ====================================
     利用状況
===================================== -->

<section class="section">

    <h2 class="section-title">
        利用状況
    </h2>


    <div class="status-grid">


        <!-- 自分の投稿 -->

        <a
            href="my-posts.html"
            class="status-card"
        >

            <span class="status-icon">
                🐶
            </span>


            <div>

                <span class="status-label">
                    自分の投稿
                </span>

                <strong id="postCount">
                    0
                </strong>

                <span class="unit">
                    件
                </span>

            </div>


            <span class="arrow">
                ›
            </span>

        </a>



        <!-- いいね -->

        <a
            href="likes.html"
            class="status-card"
        >

            <span class="status-icon">
                ❤️
            </span>


            <div>

                <span class="status-label">
                    いいねしたペット
                </span>

                <strong
    id="likeCount"
    data-server-rendered="true"
>
    <%= likedPetCount %>
</strong>
                <span class="unit">
                    件
                </span>

            </div>


            <span class="arrow">
                ›
            </span>

        </a>
        <!-- 累計獲得いいね数 -->

<div class="status-card cumulative-like-card">

    <span class="status-icon">
        💗
    </span>

    <div>

        <span class="status-label">
            獲得いいね数
        </span>

        <strong>
            <%= totalLikeCount %>
        </strong>

        <span class="unit">
            件
        </span>

    </div>

</div>



        <!-- シェア履歴 -->

        <a
            href="share-history.html"
            class="status-card"
        >

            <span class="status-icon">
                📅
            </span>


            <div>

                <span class="status-label">
                    シェア履歴
                </span>

                <strong id="shareCount">
                    0
                </strong>

                <span class="unit">
                    件
                </span>

            </div>


            <span class="arrow">
                ›
            </span>

        </a>



        <!-- 申し込み状況 -->

        <a
            href="application-status.html"
            class="status-card"
        >

            <span class="status-icon">
                📝
            </span>


            <div>

                <span class="status-label">
                    申し込み状況
                </span>

                <strong id="applicationCount">
                    0
                </strong>

                <span class="unit">
                    件
                </span>

            </div>


            <span class="arrow">
                ›
            </span>

        </a>



        <!-- ペットをシェアする -->

        <a
            href="pet-share-select.jsp"
            class="status-card"
        >

            <span class="status-icon">
                🐾
            </span>


            <div>

                <span class="status-label">
                    ペットをシェアする
                </span>

                <span class="unit">
                    自分のペットをシェアできます
                </span>

            </div>


            <span class="arrow">
                >
            </span>

        </a>



        <!-- ペットシェアリクエスト -->

        <a
            href="pet-share-request.html"
            class="status-card"
        >

            <span class="status-icon">
                📩
            </span>


            <div>

                <span class="status-label">
                    ペットシェアリクエスト
                </span>

                <span class="unit">
                    届いたシェア申込みを確認できます
                </span>

            </div>


            <span class="arrow">
                >
            </span>

        </a>



        <!-- ペットシェア申込み状況 -->

        <a
            href="share-request-my-list.html"
            class="status-card"
        >

            <span class="status-icon">
                📋
            </span>


            <div>

                <span class="status-label">
                    ペットシェア申込み状況
                </span>

                <span class="unit">
                    自分が申し込んだシェアを確認できます
                </span>

            </div>


            <span class="arrow">
                >
            </span>

        </a>


    </div>

</section>

<!-- ====================================
     ペット別いいね数
===================================== -->

<section class="section">

    <h2 class="section-title">
        ペット別いいね数
    </h2>

    <div class="pet-like-list">

        <% if (myPets.isEmpty()) { %>

            <div class="pet-like-empty">
                まだペットが登録されていません。
            </div>

        <% } else { %>

            <% for (Pet pet : myPets) { %>

                <div class="pet-like-card">

                    <div class="pet-like-name">

                        <%= escapeHtml(pet.getPetName()) %>

                    </div>

                    <div class="pet-like-count">

                        ❤️

                        <strong>
                            <%= petDAO.getPetLikeCount(pet.getPetId()) %>
                        </strong>

                        件

                    </div>

                </div>

            <% } %>

        <% } %>

    </div>

</section>

<!-- ====================================
     その他
===================================== -->

<section class="section">

    <h2 class="section-title">
        その他
    </h2>


    <div class="menu-card">


        <!-- 設定 -->

        <a
            href="settings.html"
            class="menu-row"
        >

            <span class="menu-icon">
                ⚙️
            </span>

            <span class="menu-text">
                設定
            </span>

            <span class="arrow">
                ›
            </span>

        </a>



        <!-- 利用規約 -->

        <a
            href="terms.html"
            class="menu-row"
            id="termsLink"
        >

            <span class="menu-icon">
                📄
            </span>

            <span class="menu-text">
                利用規約
            </span>

            <span class="arrow">
                ›
            </span>

        </a>



        <!-- プライバシーポリシー -->

        <a
            href="privacy.html"
            class="menu-row"
            id="privacyLink"
        >

            <span class="menu-icon">
                🔒
            </span>

            <span class="menu-text">
                プライバシーポリシー
            </span>

            <span class="arrow">
                ›
            </span>

        </a>


    </div>

</section>


</main>





<!-- ========================================
     プロフィール画像取得
========================================= -->

<script>

document.addEventListener(
    "DOMContentLoaded",
    async function () {

        try {

            const response =
                await fetch("profile-get", {
                    method: "GET"
                });


            if (!response.ok) {

                console.error(
                    "プロフィール情報の取得に失敗しました"
                );

                return;
            }


            const profile =
                await response.json();
            /* ==============================
   自己紹介文の表示
============================== */

const selfIntroductionDisplay =
    document.getElementById("selfIntroductionDisplay");

if (
    profile.selfIntroduction &&
    profile.selfIntroduction.trim() !== ""
) {

    selfIntroductionDisplay.textContent =
        profile.selfIntroduction;

} else {

    selfIntroductionDisplay.textContent =
        "まだ自己紹介文がありません。";

}

            const profileImage =
                document.getElementById(
                    "profileImage"
                );


            const profileDefaultIcon =
                document.getElementById(
                    "profileDefaultIcon"
                );


            /*
             * DBにプロフィール画像が登録されている場合
             */

            if (
                profile.profileImage &&
                profile.profileImage.trim() !== ""
            ) {

                profileImage.src =
                    profile.profileImage;

                profileImage.style.display =
                    "block";

                profileDefaultIcon.style.display =
                    "none";

            }


            /*
             * プロフィール画像がない場合
             * 今まで通り🐾を表示
             */

            else {

                profileImage.style.display =
                    "none";

                profileDefaultIcon.style.display =
                    "block";
            }


        } catch (error) {

            console.error(
                "プロフィール画像取得エラー：",
                error
            );

        }

    }

);

</script>



<script src="mypage.js"></script>

<script src="common-menu.js"></script>

<script src="bottom-nav.js"></script>



<!-- ========================================
     シェア完了・エラー表示制御
========================================= -->

<script>

document.addEventListener(
    "DOMContentLoaded",
    function () {


        const successMessage =
            document.getElementById(
                "share-success-message"
            );


        const stopSuccessMessage =
            document.getElementById(
                "share-stop-success-message"
            );


        const errorMessage =
            document.getElementById(
                "share-error-message"
            );



        /*
         * シェア開始成功
         */

        if (successMessage) {

            setTimeout(function () {

                successMessage.style.display =
                    "none";

            }, 3000);

        }



        /*
         * シェア停止成功
         */

        if (stopSuccessMessage) {

            setTimeout(function () {

                stopSuccessMessage.style.display =
                    "none";

            }, 3000);

        }



        /*
         * エラーメッセージ
         */

        if (errorMessage) {

            setTimeout(function () {

                errorMessage.style.display =
                    "none";

            }, 3000);

        }



        /*
         * URLからメッセージ用パラメータを削除
         */

        const url =
            new URL(window.location.href);


        url.searchParams.delete(
            "shareSuccess"
        );


        url.searchParams.delete(
            "shareStopSuccess"
        );


        url.searchParams.delete(
            "shareError"
        );


        window.history.replaceState(
            {},
            document.title,
            url.pathname
        );

    }

);

</script>


</body>

</html>