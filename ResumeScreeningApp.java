import org.apache.commons.text.similarity.CosineSimilarity; // This is actually for string similarity, not vector. We'll implement vector cosine.
import java.util.*;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import java.util.stream.Collectors;

public class ResumeScreeningApp{

    // --- 1. Text Preprocessing Utilities ---
    private static final Set<String> STOP_WORDS = new HashSet<>(Arrays.asList(
            "a", "an", "the", "and", "or", "but", "is", "are", "was", "were", "be", "been", "being",
            "have", "has", "had", "do", "does", "did", "not", "no", "yes", "he", "she", "it", "we",
            "you", "they", "this", "that", "these", "those", "for", "with", "at", "by", "from", "up",
            "down", "in", "out", "on", "off", "over", "under", "again", "further", "then", "once",
            "here", "there", "when", "where", "why", "how", "all", "any", "both", "each", "few",
            "more", "most", "other", "some", "such", "nor", "only", "own", "same", "so", "than",
            "too", "very", "s", "t", "can", "will", "just", "don", "should", "now"
    ));

    public static List<String> preprocessText(String text) {
        // Convert to lowercase
        text = text.toLowerCase();

        // Remove special characters and numbers (keep only letters and spaces)
        Pattern pattern = Pattern.compile("[^a-z\\s]");
        Matcher matcher = pattern.matcher(text);
        text = matcher.replaceAll(" ");

        // Normalize whitespace
        text = text.replaceAll("\\s+", " ").trim();

        // Tokenize and remove stop words
        return Arrays.stream(text.split(" "))
                .filter(word -> !word.isEmpty() && !STOP_WORDS.contains(word))
                .collect(Collectors.toList());
    }

    // --- 2. TF-IDF Implementation ---

    // Calculates Term Frequency (TF) for a given term in a document
    public static Map<String, Double> calculateTf(List<String> documentTokens) {
        Map<String, Double> tfMap = new HashMap<>();
        if (documentTokens.isEmpty()) return tfMap;

        for (String token : documentTokens) {
            tfMap.put(token, tfMap.getOrDefault(token, 0.0) + 1.0);
        }

        // Normalize by total number of terms in the document
        int totalTerms = documentTokens.size();
        tfMap.forEach((term, count) -> tfMap.put(term, count / totalTerms));
        return tfMap;
    }

    // Calculates Inverse Document Frequency (IDF) for each term across all documents
    public static Map<String, Double> calculateIdf(List<List<String>> allDocumentsTokens) {
        Map<String, Double> idfMap = new HashMap<>();
        int totalDocuments = allDocumentsTokens.size();

        // Count document frequency for each term
        Map<String, Integer> documentFrequency = new HashMap<>();
        for (List<String> docTokens : allDocumentsTokens) {
            Set<String> uniqueTermsInDoc = new HashSet<>(docTokens);
            for (String term : uniqueTermsInDoc) {
                documentFrequency.put(term, documentFrequency.getOrDefault(term, 0) + 1);
            }
        }

        // Calculate IDF
        documentFrequency.forEach((term, docCount) ->
                idfMap.put(term, Math.log((double) totalDocuments / (1 + docCount))) // Add 1 to avoid division by zero
        );
        return idfMap;
    }

    // Calculates TF-IDF vector for a document
    public static Map<String, Double> calculateTfIdfVector(List<String> documentTokens, Map<String, Double> idfMap) {
        Map<String, Double> tfVector = calculateTf(documentTokens);
        Map<String, Double> tfIdfVector = new HashMap<>();
        for (Map.Entry<String, Double> entry : tfVector.entrySet()) {
            String term = entry.getKey();
            Double tf = entry.getValue();
            Double idf = idfMap.getOrDefault(term, 0.0); // If term not in IDF map, its IDF is 0
            tfIdfVector.put(term, tf * idf);
        }
        return tfIdfVector;
    }

    // --- 3. Cosine Similarity ---

    public static double cosineSimilarity(Map<String, Double> vec1, Map<String, Double> vec2) {
        Set<String> allTerms = new HashSet<>();
        allTerms.addAll(vec1.keySet());
        allTerms.addAll(vec2.keySet());

        double dotProduct = 0.0;
        double normA = 0.0;
        double normB = 0.0;

        for (String term : allTerms) {
            double val1 = vec1.getOrDefault(term, 0.0);
            double val2 = vec2.getOrDefault(term, 0.0);

            dotProduct += val1 * val2;
            normA += val1 * val1;
            normB += val2 * val2;
        }

        if (normA == 0 || normB == 0) {
            return 0.0; // Avoid division by zero, means one vector is empty
        }

        return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
    }

    // --- Main Application Logic ---

    public static void main(String[] args) {
        // Simulated Resume Data
        Map<String, String> resumes = new LinkedHashMap<>(); // LinkedHashMap to preserve order
        resumes.put("resume1.txt", "John Doe. Education: Bachelor of Science in Computer Science, University XYZ (2020). " +
                                 "Experience: Software Engineer at TechCorp (2021-Present) - Developed web applications using Python, Django, React. " +
                                 "Skills: Python, Django, React, JavaScript, SQL, AWS, Git, Agile.");
        resumes.put("resume2.txt", "Jane Smith. Education: Master of Business Administration, Business School ABC (2019). " +
                                 "Experience: Marketing Manager at Global Brands (2020-Present) - Developed and executed marketing campaigns. " +
                                 "Skills: Marketing Strategy, SEO, SEM, Social Media, Content Creation, Analytics.");
        resumes.put("resume3.txt", "Peter Jones. Education: Ph.D. in Data Science, University PQR (2022). " +
                                 "Experience: Data Scientist at Data Insights (2022-Present) - Built machine learning models for predictive analytics. " +
                                 "Skills: Python, R, Machine Learning, Deep Learning, SQL, Statistics, Data Visualization.");

        // Simulated Job Descriptions
        String jobDescriptionSWE = "Job Title: Software Engineer. Responsibilities: Design, develop, and test software applications. " +
                                  "Work with Python, Java, and cloud platforms like AWS. Qualifications: Bachelor's degree in Computer Science. " +
                                  "Proficient in Python, web frameworks (Django/Flask), and REST APIs.";
        String jobDescriptionDS = "Job Title: Data Scientist. Responsibilities: Build and deploy machine learning models. " +
                                 "Conduct data analysis and create visualizations. Expertise in Python, R, and statistical modeling. " +
                                 "Qualifications: Master's or Ph.D. in Data Science. Strong skills in Python, R, machine learning, and SQL.";

        // --- Preprocess all documents ---
        List<List<String>> allDocumentTokens = new ArrayList<>();
        Map<String, List<String>> cleanedResumes = new LinkedHashMap<>();
        for (Map.Entry<String, String> entry : resumes.entrySet()) {
            List<String> tokens = preprocessText(entry.getValue());
            cleanedResumes.put(entry.getKey(), tokens);
            allDocumentTokens.add(tokens);
        }

        List<String> cleanedJobDescSWETokens = preprocessText(jobDescriptionSWE);
        List<String> cleanedJobDescDSTokens = preprocessText(jobDescriptionDS);

        allDocumentTokens.add(cleanedJobDescSWETokens);
        allDocumentTokens.add(cleanedJobDescDSTokens);

        // --- Calculate IDF across all documents ---
        Map<String, Double> idfMap = calculateIdf(allDocumentTokens);

        // --- Calculate TF-IDF vectors for resumes and job descriptions ---
        Map<String, Map<String, Double>> resumeTfIdfVectors = new LinkedHashMap<>();
        for (Map.Entry<String, List<String>> entry : cleanedResumes.entrySet()) {
            resumeTfIdfVectors.put(entry.getKey(), calculateTfIdfVector(entry.getValue(), idfMap));
        }

        Map<String, Double> jobDescSWETfIdfVector = calculateTfIdfVector(cleanedJobDescSWETokens, idfMap);
        Map<String, Double> jobDescDSTfIdfVector = calculateTfIdfVector(cleanedJobDescDSTokens, idfMap);

        // --- Rank Resumes for Software Engineer Job ---
        System.out.println("--- Ranking for Software Engineer Job ---");
        List<Map.Entry<String, Double>> sweScores = new ArrayList<>();
        for (Map.Entry<String, Map<String, Double>> entry : resumeTfIdfVectors.entrySet()) {
            double similarity = cosineSimilarity(jobDescSWETfIdfVector, entry.getValue());
            sweScores.add(new AbstractMap.SimpleEntry<>(entry.getKey(), similarity));
        }
        sweScores.sort(Map.Entry.comparingByValue(Comparator.reverseOrder()));
        for (int i = 0; i < sweScores.size(); i++) {
            Map.Entry<String, Double> entry = sweScores.get(i);
            System.out.printf("%d. %s: Score = %.4f%n", (i + 1), entry.getKey(), entry.getValue());
        }

        // --- Rank Resumes for Data Scientist Job ---
        System.out.println("\n--- Ranking for Data Scientist Job ---");
        List<Map.Entry<String, Double>> dsScores = new ArrayList<>();
        for (Map.Entry<String, Map<String, Double>> entry : resumeTfIdfVectors.entrySet()) {
            double similarity = cosineSimilarity(jobDescDSTfIdfVector, entry.getValue());
            dsScores.add(new AbstractMap.SimpleEntry<>(entry.getKey(), similarity));
        }
        dsScores.sort(Map.Entry.comparingByValue(Comparator.reverseOrder()));
        for (int i = 0; i < dsScores.size(); i++) {
            Map.Entry<String, Double> entry = dsScores.get(i);
            System.out.printf("%d. %s: Score = %.4f%n", (i + 1), entry.getKey(), entry.getValue());
        }
    }
}