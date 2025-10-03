package dogy.utils;

import jakarta.servlet.http.HttpServletRequest;

import java.util.Arrays;
import java.util.List;

public class Coordinates {
    private double x;
    private double y;
    private double r;


    public Coordinates(HttpServletRequest request) throws NumberFormatException {
        this(
                request.getParameter("x"),
                request.getParameter("y"),
                request.getParameter("r")
        );
    }

    public Coordinates(String x, String y, String r) throws NumberFormatException {
        if (x == null || x.isEmpty())
            throw new NumberFormatException("x is invalid");
        if (y == null || y.isEmpty())
            throw new NumberFormatException("y is invalid");
        if (r == null || r.isEmpty())
            throw new NumberFormatException("x is invalid");

        double xt = ParseDouble(x);
        double yt = ParseDouble(y);
        double rt = ParseDouble(r);

//        if (xt > 4 || xt < -4)
//            throw new NumberFormatException("x should be in [-4;4]");
//
//        if (yt > 3 || yt < -3)
//            throw new NumberFormatException("y should be in [-3;3]");
//
        if (rt > 3 || rt < 1)
            throw new NumberFormatException("r should be in [1;3]");
//
//        List<Double> validXValues = Arrays.asList(-4.0,-3.0,-2.0,-1.0,0.0,1.0,2.0,3.0,4.0);
//        List<Double> validRValues = Arrays.asList(1.0,1.5,2.0,2.5,3.0);
//        if(!validXValues.contains(xt))
//            throw new NumberFormatException("x should be in {-4,-3,-2,-1,0,1,2,3,4}");
//        if(!validRValues.contains(rt))
//            throw new NumberFormatException("r should be in {1.0,1.5,2.0,2.5,3.0}");


        //Rounding x,y,r to 5 digits precision
        this.x = (double)Math.round(xt * 100000d) / 100000d;
        this.y = (double)Math.round(yt * 100000d) / 100000d;
        this.r = (double)Math.round(rt * 100000d) / 100000d;
    }

    private Double ParseDouble(String s) throws NumberFormatException {
        try {
            return Double.parseDouble(s);
        }
        catch (NumberFormatException e) {
            throw new NumberFormatException("Argument is invalid for input string: "+s);
        }
    }
    public double getX() {
        return x;
    }

    public double getY() {
        return y;
    }

    public double getR() {
        return r;
    }
}
