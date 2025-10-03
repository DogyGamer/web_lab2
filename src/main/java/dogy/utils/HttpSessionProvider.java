package dogy.utils;

import jakarta.servlet.http.HttpSession;

import java.util.ArrayList;
import java.util.List;

public class HttpSessionProvider {

    public static void addEntry(HttpSession session, CheckResult entryToAdd) {
        List<CheckResult> history = getHistory(session);
        history.add(entryToAdd);
        session.setAttribute("results", history);
    }

    public static void clearHistory(HttpSession session) {
        List<CheckResult> cleanHistory = new ArrayList<>();
        session.setAttribute("results", cleanHistory);
    }

    public static List<CheckResult> getHistory(HttpSession session) {
        // Получаем список результатов из сессии
        List<CheckResult> results = (List<CheckResult>) session.getAttribute("results");
        if (results == null) {
            results = new ArrayList<>();
            session.setAttribute("results", results);
        }

        return results;
    }
}
