package dogy.utils;

public record CheckResult(
        double x,
        double y,
        double r,
        boolean result,
        String time_elapsed,
        String time_started
) {
    public CheckResult(Coordinates coordinates, boolean result, String time_elapsed, String time_started) {
        this(
            coordinates.getX(),
            coordinates.getY(),
            coordinates.getR(),
            result,
            time_elapsed,
            time_started
        );
    }
}
