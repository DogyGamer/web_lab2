<%--<%@ taglib prefix="core" uri="http://java.sun.com/jsp/jstl/core" %>--%>
<%@ page import="dogy.utils.CheckResult" %>
<%@ page import="java.util.List" %>
<%@ page import="jakarta.json.bind.Jsonb" %>
<%@ page import="jakarta.json.bind.JsonbBuilder" %>
<%
    String historyJson = "[]";
    List<CheckResult> history = (List<CheckResult>) session.getAttribute("results");
    Jsonb jsonb = JsonbBuilder.create();
    String jsonResponse = jsonb.toJson(history);
    if (history != null) {
        historyJson = jsonResponse;
    }
%>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Web lab 2 (467109)</title>
    <link rel="stylesheet" href="styles/style.css">
    <link rel="stylesheet" href="styles/selects.css">
    <link rel="stylesheet" href="styles/header.css">
    <script defer src="scripts/historyReader.js"></script>
    <script defer src="scripts/formValidation.js"></script>
    <script defer src="scripts/graphUtils.js"></script>
    <script defer src="scripts/script.js"></script>
</head>
<body>
<input type="hidden" id="historyData" value='<%= historyJson %>' />
<nav class="navbar">
    <div id="info">
        Pluyshchev Alexandr <b>P3213</b>
        <span>v. <span class="lab_variant">1706</span></span>
    </div>
    <a href="https://github.com/DogyGamer" target="_blank" id="github">My Github</a>
</nav>

<main class="container">
    <section class="">
        <fieldset id="xs">
            <legend>Select parameters</legend>
            <form action="/" method="GET" id="data-form">
                <fieldset id="xs">
                    <legend>Select X:</legend>
                    <div class="xs x-checkboxes">
                        <%
                            double[] xValues = {-4, -3, -2, -1, 0,1, 2, 3, 4};
                            for (double xVal : xValues) {
                                String checkboxId = "x_" + String.valueOf(xVal).replace(".", "_");
                        %>
                        <div class="checkbox-item">
                            <input type="checkbox"
                                   name="x"
                                   value="<%= xVal %>"
                                   id="<%= checkboxId %>"
                                   class="x-checkbox">
                            <label for="<%= checkboxId %>" class="checkbox-label">
                                <%= xVal %>
                            </label>
                        </div>
                        <%
                            }
                        %>
                    </div>
                </fieldset>

                <fieldset id="xs">
                    <legend>Select Y:</legend>
                    <label for="y">Enter Y:</label>
                    <input type="text" class="input-y" id="y" name="y" required>
                </fieldset>
                <fieldset id="xs">
                    <legend>Select R:</legend>
                    <div class="xs x-checkboxes">
                        <%
                            double[] rValues = {1, 1.5, 2, 2.5, 3};
                            for (double rVal : rValues) {
                                String checkboxId = "r_" + String.valueOf(rVal).replace(".", "_");
                        %>
                        <div class="checkbox-item">
                            <input type="checkbox"
                                   name="r"
                                   value="<%= rVal %>"
                                   id="<%= checkboxId %>"
                                   class="x-checkbox">
                            <label for="<%= checkboxId %>" class="checkbox-label">
                                <%= rVal %>
                            </label>
                        </div>
                        <%
                            }
                        %>
                    </div>
                </fieldset>
                <button type="submit">Submit</button>
            </form>
        </fieldset>
        <button class="clear-history">Clear history</button>
        <div id="error" hidden>
        </div>
    </section>
    <section class="results-section">
        <fieldset id="xs">
            <legend>Graph</legend>
            <canvas id="graph" width="450" height="450"></canvas>
        </fieldset>

    </section>
</main>
<div class="table-container">
    <fieldset id="xs" class="">
        <legend>Result Table:</legend>
        <table class="result-table" id="result-table">
            <tr>
                <th>x</th>
                <th>y</th>
                <th>r</th>
                <th>result</th>
            </tr>
            <%
                List<CheckResult> results = (List<CheckResult>) session.getAttribute("results");
                if (results != null) {
                    for (CheckResult result : results) {
            %>
            <tr>
                <td><%= result.x() %></td>
                <td><%= result.y() %></td>
                <td><%= result.r() %></td>
                <td><%= result.result() %></td>
            </tr>
            <%
                    }
                }
            %>
        </table>
    </fieldset>
</div>
</body>
</html>
