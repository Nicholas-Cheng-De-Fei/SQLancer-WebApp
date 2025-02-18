package sqlancer;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Sinks;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

import java.io.IOException;

class CLIControllerTest {

    // Declare CLIController and LogOutputStream
    private CLIController cliController;

    @Mock
    private LogOutputStream mockLogOutputStream;

    @BeforeEach
    void setUp() {
        // Mocks all classes with Mock annotation
        MockitoAnnotations.openMocks(this);

        // Instantiate CLIController
        cliController = new CLIController();
    }

    @Test
    void testStreamLogsReturns() {

        Flux<String> logStream = cliController.streamLogs();

        // Assert logStream is not null
        assertNotNull(logStream);
    }

    @Test
    void testStartLogging() throws IOException {

        // Start logging
        cliController.startLogging();

        // Instantiate testSink and testStream
        Sinks.Many<String> testSink = Sinks.many().multicast().onBackpressureBuffer();
        LogOutputStream testStream = new LogOutputStream(testSink, false);

        try {
            // Set logging to be true
            testStream.setLoggingActive(true);

            // Assert logging is true
            assertTrue(testStream.isLoggingActive());
        } finally {

            // Ensure the stream is closed to prevent resource leaks
            testStream.close();
        }
    }

    @Test
    void testStreamOutputsLogs() throws IOException {

        // Instantiate testSink and testStream
        Sinks.Many<String> testSink = Sinks.many().multicast().onBackpressureBuffer();
        LogOutputStream testStream = new LogOutputStream(testSink, true);

        try {
            // Write to testStream a test message
            testStream.write("Test message".getBytes(), 0, "Test message".length());
            testStream.write('\n');

            // Convert into Reactive Stream
            Flux<String> logStreamTest = testSink.asFlux();

            // Gets first emitted message from Reactive Stream
            String receivedLog = logStreamTest.blockFirst();

            // Assert message is as expected
            assertEquals("Test message", receivedLog);

        } finally {

            // Ensure the stream is closed to prevent memory leaks
            testStream.close();
        }

    }

}
