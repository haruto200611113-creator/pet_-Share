package com.petshare;

import java.io.IOException;
import java.util.List;

import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;

@WebServlet("/likes")
public class LikesServlet extends HttpServlet {

    private static final long serialVersionUID = 1L;

    private final PetDAO petDAO = new PetDAO();

    @Override
    protected void doGet(
            HttpServletRequest request,
            HttpServletResponse response)
            throws ServletException, IOException {

        request.setCharacterEncoding("UTF-8");
        response.setContentType("application/json; charset=UTF-8");
        response.setCharacterEncoding("UTF-8");

        // ログイン情報を取得
        HttpSession session = request.getSession(false);

        if (session == null
                || session.getAttribute("accountId") == null) {

            response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);

            response.getWriter().write(
                    "{\"success\":false,\"message\":\"ログインしてください\"}");

            return;
        }

        int accountId = (Integer) session.getAttribute("accountId");

        // いいねしたペットを取得
        List<Pet> pets = petDAO.findLikedPets(accountId);

        // JSONを作成
        StringBuilder json = new StringBuilder();

        json.append("{\"success\":true,\"pets\":[");

        for (int i = 0; i < pets.size(); i++) {

            Pet pet = pets.get(i);

            if (i > 0) {
                json.append(",");
            }

            json.append("{");

            json.append("\"petId\":")
                    .append(pet.getPetId())
                    .append(",");

            json.append("\"petName\":\"")
                    .append(escapeJson(pet.getPetName()))
                    .append("\",");

            json.append("\"petImage\":\"")
                    .append(escapeJson(pet.getPetImage()))
                    .append("\",");

            json.append("\"petType\":\"")
                    .append(escapeJson(pet.getPetType()))
                    .append("\"");

            json.append("}");
        }

        json.append("]}");

        response.getWriter().write(json.toString());
    }

    // JSON用文字列エスケープ
    private String escapeJson(String value) {

        if (value == null) {
            return "";
        }

        return value
                .replace("\\", "\\\\")
                .replace("\"", "\\\"")
                .replace("\n", "\\n")
                .replace("\r", "\\r");
    }
}