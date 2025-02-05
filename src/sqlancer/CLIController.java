package sqlancer;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Sinks;

import java.io.PrintStream;
import java.nio.charset.StandardCharsets;

@RestController
@RequestMapping("/cli")
public class CLIController {

    // Declare logSink for log stream
    private final Sinks.Many<String> logSink = Sinks.many().multicast().onBackpressureBuffer();

    private boolean loggingActive = false;
    private final LogOutputStream logOutputStream;

    public CLIController() {
        // Init LogOutputStream with logSink and loggingActive state (initially false)
        logOutputStream = new LogOutputStream(logSink, loggingActive);

        // Redirect System.out and System.err to the LogOutputStream
        System.setOut(new PrintStream(logOutputStream, true, StandardCharsets.UTF_8));
        System.setErr(new PrintStream(logOutputStream, true, StandardCharsets.UTF_8));
    }

    @GetMapping(path = "/stream", produces = "text/event-stream")
    public Flux<String> streamLogs() {

        // Return the log stream as a Flux
        return logSink.asFlux();
    }

    @GetMapping("/start")
    public String startLogging() {

        logOutputStream.setLoggingActive(true);
        System.out.println("Logging started.");
        return "Logging started.";
    }

    @GetMapping("/stop")
    public String stopLogging() {

        logSink.tryEmitNext("Logging stopped.");
        logOutputStream.setLoggingActive(false);

        return "Logging stopped.";
    }
}