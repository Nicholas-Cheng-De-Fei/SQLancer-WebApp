public class HelloWorld {

    public static int fibonacci(int n) {
        if (n <= 1) {
            return n;
        }
        return fibonacci(n - 1) + fibonacci(n - 2);
    }

    public static void main(String[] args) {
        
        System.out.println("Program Started");

        for (int i = 1; i < 10; i++) {
            int result = fibonacci(i);
            System.out.println("Fibonacci of " + i + " is " + result);
            try {
                Thread.sleep(3000); 
            } catch (InterruptedException e) {
                e.printStackTrace();
            }
        }
    }
}
