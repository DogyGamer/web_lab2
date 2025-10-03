package dogy.servlets;


import dogy.utils.*;
import jakarta.json.bind.Jsonb;
import jakarta.json.bind.JsonbBuilder;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;
import java.io.IOException;
import java.io.PrintWriter;
import java.time.Duration;
import java.time.LocalDateTime;
import java.util.List;

@WebServlet("/check")
public class AreaCheckServlet extends HttpServlet {

    protected void doGet(HttpServletRequest request, HttpServletResponse response) throws IOException {
        response.setCharacterEncoding("UTF-8");
        PrintWriter writer = response.getWriter();
        writer.write("Hello world");
        writer.close();
    }

    protected void doPost(HttpServletRequest request, HttpServletResponse response) throws IOException {
        LocalDateTime time_started = LocalDateTime.now();
        HttpSession session = request.getSession(true); // Получаем сессию
        try {
            //Initializing and validates coordinates from request
            String xAttr = request.getAttribute("x").toString();
            String yAttr = request.getAttribute("y").toString();
            String rAttr = request.getAttribute("r").toString();
            Coordinates coordinates = new Coordinates(xAttr, yAttr, rAttr);
            boolean result = TargetCompute.Compute(coordinates);
            //Calculate elapsed time
            Duration duration = Duration.between(time_started, LocalDateTime.now());

            CheckResult checkResult = new CheckResult(
                    coordinates,
                    result,
                    duration.toString(),
                    time_started.toString()
            );

            HttpSessionProvider.addEntry(session, checkResult);
            List<CheckResult> history = HttpSessionProvider.getHistory(session);

            Jsonb jsonb = JsonbBuilder.create();
            String jsonResponse = jsonb.toJson(history);

            // Respond with JSON
            response.setContentType("application/json");
            response.setCharacterEncoding("UTF-8");
            response.setStatus(200);
            response.getWriter().println(jsonResponse);
        } catch (NumberFormatException e) {
            ResponseGenerator.SendError(response, 400, e);
        } catch (Exception e) {
            e.printStackTrace();
            ResponseGenerator.SendError(response, 500, e);
        }
    }
}
