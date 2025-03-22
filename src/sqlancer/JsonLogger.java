package sqlancer;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.List;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.annotation.JsonPropertyOrder;
import com.fasterxml.jackson.core.util.DefaultIndenter;
import com.fasterxml.jackson.core.util.DefaultPrettyPrinter;
import com.fasterxml.jackson.databind.ObjectMapper;

import sqlancer.common.query.Query;

/**
 * This class is responsible for logging the data in JSON format.
 */
public final class JsonLogger {

    private static File jsonFile;
    private static Record record;
    private static ObjectMapper jsonMapper;
    private static DefaultPrettyPrinter prettyPrinter;
    private static final String JSON_EXTENSION = ".json";
    private static final File DIRECTORY = new File("public", "data");
    private static final DateTimeFormatter FILE_FORMATTER = DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH-mm-ss");
    private static final DateTimeFormatter VARIABLE_FORMATTER = DateTimeFormatter.ofPattern("yyyy/MM/dd HH:mm:ss");
    private static JsonLogger instance = new JsonLogger();

    private JsonLogger() {
        LocalDateTime startDateTime = LocalDateTime.now();
        createDirectory(DIRECTORY);
        jsonFile = new File(DIRECTORY, startDateTime.format(FILE_FORMATTER) + JSON_EXTENSION);
        System.out.println(String.format("Filename: %s", jsonFile.getName()));
        jsonMapper = new ObjectMapper();
        record = new Record(startDateTime);
        // Solution below inspired by https://stackoverflow.com/questions/14938667
        prettyPrinter = new DefaultPrettyPrinter();
        prettyPrinter.indentArraysWith(DefaultIndenter.SYSTEM_LINEFEED_INSTANCE);
    }

    public static JsonLogger getInstance() {
        // if (instance == null) {
        // instance = new JsonLogger();
        // }
        return instance;
    }

    /**
     * This class is used to store the statistics, and bug information about the
     * queries. Solution below inspired by
     * https://stackoverflow.com/questions/19272830
     */
    @JsonPropertyOrder({ "start_date_time", "dbms", "version", "end_date_time", "total_query_count", "bug_count",
            "executions", "bugs" })
    private static final class Record {

        @JsonProperty("start_date_time")
        private final String startDateTime;

        @JsonProperty("end_date_time")
        private String endDateTime;

        @JsonProperty("dbms")
        private String dbms;

        @JsonProperty("version")
        private String version;

        @JsonProperty("total_query_count")
        private long totalQueryCount;

        @JsonProperty("executions")
        private final List<ExecutionInfo> executions;

        @JsonProperty("bugs")
        private final List<BugInfo> bugs;

        Record(LocalDateTime startDateTime) {
            this.startDateTime = startDateTime.format(VARIABLE_FORMATTER);
            this.totalQueryCount = 0;
            this.dbms = null;
            this.version = null;
            this.bugs = new ArrayList<>();
            this.executions = new ArrayList<>();
        }

        @JsonProperty("bug_count")
        public int getBugCount() {
            return bugs.size();
        }

        public String getDbms() {
            return this.dbms;
        }

        public String getVersion() {
            return this.version;
        }

        public void setEndDateTime(String endDateTime) {
            this.endDateTime = endDateTime;
        }

        public void setDbms(String dbms) {
            this.dbms = dbms;
        }

        public void setVersion(String version) {
            this.version = version;
        }

        public void setTotalQueryCount(long totalQueryCount) {
            this.totalQueryCount = totalQueryCount;
        }

        /**
         * This method is used to add the execution information of the queries that were
         * executed during testing.
         *
         * @param executionDateTime
         *                            The date and time when the queries were executed
         * @param totalQueryCount
         *                            The total number of queries that were executed
         *                            during
         *                            testing.
         * @param throughput
         *                            The throughput of the queries that were executed
         *                            during testing.
         * @param dbs
         *                            The database that was tested.
         * @param successPercentage   The percentage of successful queries executed
         * @param queryCount
         *                            The number of queries that were executed during
         *                            testing.
         * @param threadShutDownCount
         *                            The number of threads that were shut down.
         */
        public void addExecutionInfo(String executionDateTime, long totalQueryCount, long queryCount, double throughput,
                double dbs, long successPercentage, long threadShutDownCount) {
            this.executions.add(new ExecutionInfo(executionDateTime, totalQueryCount, queryCount, throughput, dbs,
                    successPercentage, threadShutDownCount));
            setEndDateTime(executionDateTime);
        }

        /**
         * This method is used to add a bug to the list of bugs that were found during
         * testing.
         *
         * @param bug
         *            The bug that was found during testing.
         */
        public void addBug(BugInfo bug) {
            // all bugs should be for the same DBMS
            assert bug.getDbms().equals(this.dbms);
            this.bugs.add(bug);
        }
    }

    /**
     * This class is used to store information about the throughput of the queries
     * that were executed during testing.
     */
    @JsonPropertyOrder({ "execution_date_time", "total_query_count", "query_count", "throughput", "dbs",
            "success_percentage", "thread_shut_down_count" })
    private static final class ExecutionInfo {

        @JsonProperty("execution_date_time")
        private final String executionDateTime;

        @JsonProperty("total_query_count")
        private final long totalQueryCount;

        @JsonProperty("query_count")
        private final long queryCount;

        @JsonProperty("throughput")
        private final double throughput;

        @JsonProperty("dbs")
        private final double dbs;

        @JsonProperty("success_percentage")
        private final long successPercentage;

        @JsonProperty("thread_shut_down_count")
        private final long threadShutDownCount;

        ExecutionInfo(String executionDateTime, long totalQueryCount, long queryCount, double throughput,
                double dbs, long successPercentage, long threadShutDownCount) {
            this.executionDateTime = executionDateTime;
            this.totalQueryCount = totalQueryCount;
            this.queryCount = queryCount;
            this.throughput = throughput;
            this.dbs = dbs;
            this.successPercentage = successPercentage;
            this.threadShutDownCount = threadShutDownCount;
        }
    }

    /**
     * This class is used to store information about a bug that was found during
     * testing.
     */
    @JsonPropertyOrder({ "dbms", "version", "database", "seed", "severity", "title", "detected_date_time", "text",
            "sql_statements" })
    private static final class BugInfo {

        @JsonProperty("dbms")
        private final String dbms;

        @JsonProperty("version")
        private final String version;

        @JsonProperty("database")
        private final String database;

        @JsonProperty("seed")
        private final long seed;

        @JsonProperty("title")
        private final String title;

        @JsonProperty("detected_date_time")
        private final String detectedDateTime;

        @JsonProperty("severity")
        private final int severity;

        @JsonProperty("text")
        private final String text;

        @JsonProperty("sql_statements")
        private final String[] sqlStatements;

        BugInfo(String dbms, StateToReproduce state, String text) {
            this.dbms = dbms;
            this.version = state.getDatabaseVersion();
            this.database = state.getDatabaseName();
            this.seed = state.getSeedValue();
            this.title = state.getException();
            this.detectedDateTime = LocalDateTime.now().format(VARIABLE_FORMATTER);
            this.severity = 0;
            this.text = text;
            this.sqlStatements = state.getStatements().stream().map(Query::getQueryString).toArray(String[]::new);
        }

        String getDbms() {
            return this.dbms;
        }
    }

    /**
     * This method is used to log the DBMS and version that was tested.
     *
     * @param dbms
     *                The name of the DBMS that was tested.
     * @param version
     *                The version of the DBMS that was tested.
     */
    public void logProviderInfo(String dbms, String version) {
        if (record.getDbms() == null && record.getVersion() == null) {
            record.setDbms(dbms);
            record.setVersion(version);
            logJsonFile();
        }
    }

    /**
     * This method is used to log a bug that was found during testing. Solution
     * below inspired by
     * https://www.baeldung.com/jackson-object-mapper-tutorial#1-java-object-to-json
     *
     * @param dbms
     *              The name of the DBMS that was tested.
     * @param state
     *              The state that was used to reproduce the bug.
     * @param text
     *              A description of the bug.
     */
    public void logBugInfo(String dbms, StateToReproduce state, String text) {
        BugInfo bug = new BugInfo(dbms, state, text);
        record.addBug(bug);
        logJsonFile();
    }

    /**
     * This method is used to log the number of queries that were executed during
     * testing.
     *
     * @param totalQueryCount
     *                        The total number of queries that were executed during
     *                        testing.
     */
    public void logNumberOfQueries(long totalQueryCount) {
        record.setTotalQueryCount(totalQueryCount);
        logJsonFile();
    }

    /**
     * This method logs execution information of the threads.
     *
     * @param executionDateTime
     *                            The date and time when the queries were executed
     * @param totalQueryCount
     *                            The total number of queries that were executed
     *                            during
     *                            testing.
     * @param throughput
     *                            The throughput of the queries that were executed
     *                            during testing.
     * @param dbs
     *                            The database that was tested.
     * @param successPercentage   The percentage of successful queries executed
     * @param queryCount
     *                            The number of queries that were executed during
     *                            testing.
     * @param threadShutDownCount
     *                            The number of threads that were shut down.
     */
    public void logExecutionInfo(String executionDateTime, long totalQueryCount, long queryCount, double throughput,
            double dbs, long successPercentage, long threadShutDownCount) {
        record.addExecutionInfo(executionDateTime, totalQueryCount, queryCount, throughput, dbs, successPercentage,
                threadShutDownCount);
        logJsonFile();
    }

    /**
     * This method is used to log into the JSON file the number of queries that were
     * executed during testing.
     */
    private void logJsonFile() {
        assert jsonFile != null;
        try {
            jsonMapper.writer(prettyPrinter).writeValue(jsonFile, record);
        } catch (IOException e) {
            throw new AssertionError(e);
        }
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
