package dogy.utils;

import jakarta.servlet.http.HttpServletResponse;

import java.io.IOException;

public class ResponseGenerator {

    private static final String ERROR_JSON_RESPONSE = """
            {
                "message": "%s"
            }
            """;
    public static void SendError(HttpServletResponse response, int statusCode, String errorMessage) {
        try {
            response.setContentType("application/json");
            response.setStatus(statusCode);
            var message = String.format(ERROR_JSON_RESPONSE, errorMessage);
            response.getWriter().write(message);
        }
        catch (IOException e) {
            System.out.println("An error occurred while sending error: " + e.getMessage());
        }
    }
    public static void SendError(HttpServletResponse response, int statusCode, Exception e) {
        SendError(response, statusCode, e.getMessage());
    }
}
