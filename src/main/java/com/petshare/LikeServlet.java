package com.petshare;

import java.io.IOException;

import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;

@WebServlet("/like")
public class LikeServlet extends HttpServlet {

    private static final long serialVersionUID = 1L;

    private final PetDAO petDAO = new PetDAO();

    @Override
    protected void doPost(
            HttpServletRequest request,
            HttpServletResponse response)
            throws ServletException, IOException {

        request.setCharacterEncoding("UTF-8");

        response.setContentType("application/json; charset=UTF-8");
        response.setCharacterEncoding("UTF-8");

        // =====================================
        // ログイン確認
        // =====================================

        HttpSession session = request.getSession(false);

        if (session == null
                || session.getAttribute("accountId") == null) {

            response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);

            response.getWriter().write(
                    "{\"success\":false,\"message\":\"ログインしてください\"}");

            return;
        }

        // =====================================
        // ログインユーザーID取得
        // =====================================

        int accountId;

        try {

            accountId = (Integer) session.getAttribute("accountId");

        } catch (ClassCastException e) {

            response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);

            response.getWriter().write(
                    "{\"success\":false,\"message\":\"ログイン情報が正しくありません\"}");

            return;
        }

        // =====================================
        // リクエスト取得
        // =====================================

        String petIdText = request.getParameter("petId");

        String likedText = request.getParameter("liked");

        if (petIdText == null || likedText == null) {

            response.setStatus(HttpServletResponse.SC_BAD_REQUEST);

            response.getWriter().write(
                    "{\"success\":false,\"message\":\"入力情報が不足しています\"}");

            return;
        }

        int petId;

        try {

            petId = Integer.parseInt(petIdText);

        } catch (NumberFormatException e) {

            response.setStatus(HttpServletResponse.SC_BAD_REQUEST);

            response.getWriter().write(
                    "{\"success\":false,\"message\":\"ペットIDが正しくありません\"}");

            return;
        }

        if (petId <= 0
                || (!"true".equals(likedText)
                        && !"false".equals(likedText))) {

            response.setStatus(HttpServletResponse.SC_BAD_REQUEST);

            response.getWriter().write(
                    "{\"success\":false,\"message\":\"入力値が正しくありません\"}");

            return;
        }

        // =====================================
        // いいね登録・解除
        // =====================================

        boolean success;

        boolean liked = Boolean.parseBoolean(likedText);

        if (liked) {

            success = petDAO.addLike(accountId, petId);

        } else {

            success = petDAO.removeLike(accountId, petId);
        }

        // =====================================
        // 結果返却
        // =====================================

        if (success) {

            response.getWriter().write(
                    "{\"success\":true,\"liked\":" + liked + "}");

        } else {

            response.setStatus(HttpServletResponse.SC_BAD_REQUEST);

            response.getWriter().write(
                    "{\"success\":false,\"message\":\"いいねの更新に失敗しました\"}");
        }
    }
}