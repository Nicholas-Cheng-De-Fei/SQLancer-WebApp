package sqlancer;

import java.io.PrintStream;
import java.nio.charset.StandardCharsets;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import reactor.core.publisher.Flux;
import reactor.core.publisher.Sinks;

/**
 * Spring REST controller to handle CLI log streaming and activation. Redirects system output streams to a stream that
 * can be consumed by the client
 */
@RestController
@RequestMapping("/cli")
public class CLIController {

    /** Sink for streaming log messages. */
    private final Sinks.Many<String> logSink = Sinks.many().multicast().onBackpressureBuffer();

    /** Boolean flag indicating whether logging is currently active. */
    private boolean loggingActive = false;

    /** Output stream that redirects logs to the logSink. */
    private final LogOutputStream logOutputStream;

    /**
     * Initializes the controller by setting up an output stream for logging. Redirects System.out and System.err to
     * LogOutputStream.
     */
    public CLIController() {
        // Init LogOutputStream with logSink and loggingActive state (initially false)
        logOutputStream = new LogOutputStream(logSink, loggingActive);

        // Redirect System.out and System.err to the LogOutputStream
        System.setOut(new PrintStream(logOutputStream, true, StandardCharsets.UTF_8));
        System.setErr(new PrintStream(logOutputStream, true, StandardCharsets.UTF_8));
    }

    /**
     * Provides a stream of log messages.
     *
     * @return Flux emitting log messages as they are produced.
     */
    @GetMapping(path = "/stream", produces = "text/event-stream")
    public Flux<String> streamLogs() {

        // Return the log stream as a Flux
        return logSink.asFlux();
    }

    /**
     * Starts logging by enabling the stream to forward logs to the sink.
     */
    @GetMapping("/start")
    public void startLogging() {

        logOutputStream.setLoggingActive(true);
    }
}
