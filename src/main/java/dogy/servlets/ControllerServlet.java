package dogy.servlets;

import com.fasterxml.jackson.databind.ObjectMapper;
import dogy.utils.HttpSessionProvider;
import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import dogy.utils.ResponseGenerator;
import jakarta.servlet.http.HttpSession;

import java.io.BufferedReader;
import java.io.IOException;
import java.util.Map;
import java.util.Objects;

@WebServlet("/controller/*")
public class ControllerServlet extends HttpServlet {
    private final ObjectMapper objectMapper = new ObjectMapper();
    protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        processRequest(request, response);
    }
    private void processRequest(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        try {
            String uri = request.getRequestURI();
            StringBuilder requestBody = new StringBuilder();
            try (BufferedReader reader = request.getReader()) {
                String line;
                while ((line = reader.readLine()) != null) {
                    requestBody.append(line);
                }
            }
            String bodyContent = requestBody.toString();
            if (!bodyContent.trim().isEmpty()) {
                Map<String, Object> jsonParams = objectMapper.readValue(bodyContent, Map.class);
                if ((jsonParams.containsKey("x") || jsonParams.containsKey("y") || jsonParams.containsKey("r"))) {
                    if ((jsonParams.containsKey("x") && jsonParams.containsKey("y") && jsonParams.containsKey("r"))){
                        request.setAttribute("x", jsonParams.get("x"));
                        request.setAttribute("y", jsonParams.get("y"));
                        request.setAttribute("r", jsonParams.get("r"));
                        request.getRequestDispatcher("./check").forward(request, response);
                    }
                    else
                        ResponseGenerator.SendError(response, 400, "Not all required parameters provided");
                }
            }
            else if (Objects.equals(uri, "/controller/clear")) {
                HttpSession session = request.getSession(true);
                HttpSessionProvider.clearHistory(session);
            }
            else
                request.getRequestDispatcher("./index.jsp").forward(request, response);

        } catch (ServletException | IOException e) {
            ResponseGenerator.SendError(response, 500, e.getMessage());
        }
    }
}
