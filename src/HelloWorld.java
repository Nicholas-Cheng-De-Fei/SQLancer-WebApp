public class HelloWorld {

    public static int fibonacci(int n) {
        if (n <= 1) {
            return n;
        }
        return fibonacci(n - 1) + fibonacci(n - 2);
    }

    public static void main(String[] args) {
        
        System.out.println("Program Started");

        int result = fibonacci(10);

        System.out.println(result);

        System.out.println("Program Ended");
    }
}
