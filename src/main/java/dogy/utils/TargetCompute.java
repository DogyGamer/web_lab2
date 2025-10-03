package dogy.utils;

public class TargetCompute {
    public static boolean Compute(Coordinates coordinates) {
        double x = coordinates.getX();
        double y = coordinates.getY();
        double r = coordinates.getR();

        // Проверка прямоугольника (1-ая четверть)
        if (x >= 0 && y >= 0) {
            if (x <= r && y <= r/2) {
                return true;
            }
        }
        // Проверка треугольника (4-ая четверть)
        if (x >= 0 && y <= 0) {
            if (y >= ((double) 1 /2)*x - (r * ((double) 1 /2))) {
                return true;
            }
        }

        // Проверка круга (3-я четверть)
        if (x <= 0 && y <= 0) {
            if (x*x + y*y <= (r/2)*(r/2)) {
                return true;
            }
        }

        return false;
    }
}
