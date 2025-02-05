package sqlancer;

import java.io.ByteArrayOutputStream;
import java.io.PrintStream;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/cli")
public class CLIController {

    // Prepare a PrintStream for outputting CLI output
    private final ByteArrayOutputStream logStream = new ByteArrayOutputStream();
    private final PrintStream logPrintStream = new PrintStream(logStream);

    public CLIController() {
        // Redirect output including errors
        System.setOut(logPrintStream);
        System.setErr(logPrintStream);
    }

    @GetMapping
    public String getLogs() {
        return logStream.toString();
    }
}