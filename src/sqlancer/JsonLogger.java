package sqlancer;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.annotation.JsonPropertyOrder;
import com.fasterxml.jackson.databind.ObjectMapper;
import sqlancer.common.query.Query;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;

/**
 * This class is responsible for logging the data in JSON format.
 */
public class JsonLogger {

    private static JsonLogger instance = null;
    private static File JSON_FILE = null;
    private static SummaryLog summaryLog;
    private static final ObjectMapper JSON_MAPPER = new ObjectMapper();
    private static final String JSON_EXTENSION = ".json";
    private static final File DIRECTORY = new File("public", "data");
    private static final DateTimeFormatter DIRECTORY_FORMATTER = DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH-mm-ss");

    /**
     * This class is used to store the summary log of the bugs that were found during testing.
     * Solution below inspired by https://stackoverflow.com/questions/19272830
     */
    @JsonPropertyOrder({"query_count", "bug_count", "throughput", "bugs"})
    private static final class SummaryLog {

        @JsonProperty("query_count")
        private long queryCount;

        @JsonProperty("bugs")
        private final ArrayList<BugInfo> bugs;

        @JsonProperty("throughput")
        private ArrayList<Throughput> throughput;

        public SummaryLog() {
            this.queryCount = 0;
            this.bugs = new ArrayList<>();
            this.throughput = new ArrayList<>();
        }

        /**
         * This method is used to add a bug to the list of bugs that were found during testing.
         *
         * @param bug The bug that was found during testing.
         */
        public void addBug(BugInfo bug) {
            // all bugs should be for the same DBMS
            assert bugs.stream().allMatch(b -> bug.getDbms().equals(b.getDbms()));
            this.bugs.add(bug);
        }

        @JsonProperty("bug_count")
        public int getBugCount() {
            return bugs.size();
        }

        public void setQueryCount(long queryCount) {
            System.out.println(queryCount);
            this.queryCount = queryCount;
        }

        public void addThroughput(String dateTime, double throughput) {
            this.throughput.add(new Throughput(dateTime, throughput));
        }
    }

    /**
     * This class is used to store information about the throughput of the queries that were executed during testing.
     */
    @JsonPropertyOrder({"date_time", "value"})
    private static final class Throughput {

        @JsonProperty("date_time")
        private final String dateTime;

        @JsonProperty("value")
        private final double value;

        public Throughput(String dateTime, double value) {
            this.dateTime = dateTime;
            this.value = value;
        }
    }

    /**
     * This class is used to store information about a bug that was found during testing.
     */
    @JsonPropertyOrder({"dbms", "version", "database", "severity", "title", "date_time", "text", "sql_statements"})
    private static final class BugInfo {
        @JsonProperty("dbms")
        private String dbms;
        @JsonProperty("version")
        private String version;
        @JsonProperty("database")
        private String database;
        @JsonProperty("title")
        private String title;
        @JsonProperty("date_time")
        private String dateTime;
        @JsonProperty("severity")
        private int severity;
        @JsonProperty("text")
        private String text;
        @JsonProperty("sql_statements")
        private String[] sqlStatements;

        private static final DateTimeFormatter BUG_FORMATTER = DateTimeFormatter.ofPattern("yyyy/MM/dd HH:mm:ss");


        public BugInfo(String dbms, StateToReproduce state, String text) {
            this.dbms = dbms;
            this.version = state.getDatabaseVersion();
            this.database = state.getDatabaseName();
            this.title = state.getException();
            this.dateTime = LocalDateTime.now().format(BUG_FORMATTER);
            this.severity = 0;
            this.text = text;
            this.sqlStatements = state.getStatements().stream().map(Query::getQueryString).toArray(String[]::new);
        }

        String getDbms() {
            return this.dbms;
        }
    }

    private JsonLogger() {
        summaryLog = new SummaryLog();
    }

    public static JsonLogger getInstance() {
        if (instance == null) {
            instance = new JsonLogger();
        }
        return instance;
    }

    /**
     * This method is used to log a bug that was found during testing.
     * Solution below inspired by https://www.baeldung.com/jackson-object-mapper-tutorial#1-java-object-to-json
     *
     * @param dbms  The name of the DBMS that was tested.
     * @param state The state that was used to reproduce the bug.
     * @param text  A description of the bug.
     */
    public void logBug(String dbms, StateToReproduce state, String text) {
        BugInfo bug = new BugInfo(dbms, state, text);
        summaryLog.addBug(bug);

        storeJsonFile();
    }

    /**
     * This method is used to log the number of queries that were executed during testing.
     *
     * @param queryCount The number of queries that were executed during testing.
     */
    public void logNumberOfQueries(long queryCount) {
        summaryLog.setQueryCount(queryCount);
        storeJsonFile();
    }

    /**
     * This method is used to log the throughput of the queries that were executed during testing.
     *
     * @param throughput The throughput of the queries that were executed during testing.
     */
    public void logThroughput(String dateTime, double throughput) {
        summaryLog.addThroughput(dateTime, throughput);
        storeJsonFile();
    }

    /**
     *  This method is used to log into the JSON file the number of queries that were executed during testing.
     */
    private void storeJsonFile() {
        assert JSON_FILE != null;
        try {
            JSON_MAPPER.writeValue(JSON_FILE, summaryLog);
        } catch (IOException e) {
            throw new AssertionError(e);
        }
    }

    /**
     * This method is used to get the JSON file that is used to log the data.
     *
     * @param dbms The name of the DBMS that was tested.
     * @return The JSON file that is used to log the data.
     */
    public void setJsonFile(String dbms) {
        File directory = new File(DIRECTORY, dbms);
        createDirectory(directory);
        JSON_FILE = new File(directory, LocalDateTime.now().format(DIRECTORY_FORMATTER) + JSON_EXTENSION);
    }

    /**
     * This method is used to create a directory if it does not exist.
     *
     * @param directory
     */
    private void createDirectory(File directory) {
        if (directory.exists()) {
            return;
        }

        try {
            Files.createDirectories(directory.toPath());
        } catch (IOException e) {
            throw new AssertionError(e);
        }
    }
}
