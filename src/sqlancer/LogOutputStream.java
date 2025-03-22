package sqlancer;

import java.io.OutputStream;

import reactor.core.publisher.Sinks;

/**
 * LogOutputStream uses Java Sinks to emit CLI output by redirecting console
 * output into a Reactive Stream.
 * Solution was inspired by https://shorturl.at/36glK
 */
public class LogOutputStream extends OutputStream {

    private final Sinks.Many<String> sink;
    private final StringBuilder buffer = new StringBuilder();
    private boolean loggingActive;

    public LogOutputStream(Sinks.Many<String> sink, boolean loggingActive) {
        this.sink = sink;
        this.loggingActive = loggingActive;
    }

    @Override
    public void write(int charByte) {
        // If logging is active, emit logs
        if (loggingActive) {
            // If new line, emit the buffer content and reset the buffer
            if (charByte == '\n') {
                sink.tryEmitNext(buffer.toString());
                buffer.setLength(0);
            } else {
                buffer.append((char) charByte);
            }
        }
    }

    public void setLoggingActive(boolean loggingActive) {
        this.loggingActive = loggingActive;
    }

    public boolean isLoggingActive() {
        return loggingActive;
    }
}
