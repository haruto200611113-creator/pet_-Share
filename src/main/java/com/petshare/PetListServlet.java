package com.petshare;

import java.io.IOException;
import java.io.PrintWriter;
import java.text.SimpleDateFormat;
import java.util.List;

import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;

import java.util.Set;
import java.util.HashSet;

@WebServlet("/pet-list")
public class PetListServlet extends HttpServlet {

        private static final long serialVersionUID = 1L;

        private final PetDAO petDAO = new PetDAO();

        @Override
        protected void doGet(
                        HttpServletRequest request,
                        HttpServletResponse response)
                        throws ServletException, IOException {

                HttpSession session = request.getSession(false);

                // ログイン確認
                if (session == null
                                || session.getAttribute("loginUser") == null) {

                        response.setStatus(
                                        HttpServletResponse.SC_UNAUTHORIZED);

                        response.setContentType(
                                        "application/json; charset=UTF-8");

                        response.getWriter().write(
                                        "{\"error\":\"ログインしてください\"}");

                        return;
                }

                try {

                        // ログイン中のアカウントIDを取得
                        int loginAccountId = (Integer) session.getAttribute("accountId");

                        // DBから「シェア中」かつ「自分以外」のペットだけ取得
                        long startTime = System.currentTimeMillis();

                        List<Pet> pets = petDAO.findAll(loginAccountId);
                        // ログインユーザーがいいねしたペットIDを取得
                        Set<Integer> likedPetIds = new HashSet<>(
                                        petDAO.findLikedPetIds(loginAccountId));

                        long dbTime = System.currentTimeMillis() - startTime;

                        System.out.println("=================================");
                        System.out.println("ペット一覧DB取得時間: " + dbTime + " ms");
                        System.out.println("取得件数: " + pets.size() + " 件");
                        System.out.println("=================================");
                        response.setContentType(
                                        "application/json; charset=UTF-8");

                        response.setCharacterEncoding("UTF-8");

                        PrintWriter out = response.getWriter();

                        out.print("[");

                        for (int i = 0; i < pets.size(); i++) {

                                Pet pet = pets.get(i);

                                if (i > 0) {
                                        out.print(",");
                                }

                                out.print("{");

                                out.print(
                                                "\"petId\":"
                                                                + pet.getPetId()
                                                                + ",");

                                out.print(
                                                "\"name\":\""
                                                                + escapeJson(
                                                                                pet.getPetName())
                                                                + "\",");

                                out.print(
                                                "\"type\":\""
                                                                + escapeJson(
                                                                                pet.getPetType())
                                                                + "\",");

                                out.print(
                                                "\"imagePath\":\""
                                                                + escapeJson(
                                                                                pet.getPetImage())
                                                                + "\",");

                                out.print(
                                                "\"age\":"
                                                                + calculateAge(
                                                                                pet.getBirthDate())
                                                                + ",");

                                out.print(
                                                "\"area\":\"\" ,");

                                out.print(
                                                "\"createdAt\":\""
                                                                + formatDate(
                                                                                pet.getCreatedAt())
                                                                + "\",");

                                // このペットにいいねしているか確認
                                boolean liked = likedPetIds.contains(pet.getPetId());

                                out.print(
                                                "\"liked\":" + liked);
                                out.print("}");
                        }

                        out.print("]");

                } catch (Exception e) {

                        e.printStackTrace();

                        response.setStatus(
                                        HttpServletResponse.SC_INTERNAL_SERVER_ERROR);

                        response.setContentType(
                                        "application/json; charset=UTF-8");

                        response.getWriter().write(
                                        "{\"error\":\"ペット一覧の取得に失敗しました\"}");
                }
        }

        // =====================================
        // JSONエスケープ
        // =====================================

        private String escapeJson(String value) {

                if (value == null) {
                        return "";
                }

                return value
                                .replace("\\", "\\\\")
                                .replace("\"", "\\\"")
                                .replace("\n", "\\n")
                                .replace("\r", "\\r")
                                .replace("\t", "\\t");
        }

        // =====================================
        // 年齢計算
        // =====================================

        private int calculateAge(
                        java.sql.Date birthDate) {

                if (birthDate == null) {
                        return 0;
                }

                java.time.LocalDate birth = birthDate.toLocalDate();

                java.time.LocalDate today = java.time.LocalDate.now();

                int age = today.getYear()
                                - birth.getYear();

                if (today.getMonthValue() < birth.getMonthValue()
                                || (today.getMonthValue() == birth.getMonthValue()
                                                && today.getDayOfMonth() < birth.getDayOfMonth())) {

                        age--;
                }

                return Math.max(age, 0);
        }

        // =====================================
        // 日付フォーマット
        // =====================================

        private String formatDate(
                        java.sql.Timestamp timestamp) {

                if (timestamp == null) {
                        return "";
                }

                SimpleDateFormat format = new SimpleDateFormat(
                                "yyyy-MM-dd'T'HH:mm:ss");

                return format.format(timestamp);
        }
}