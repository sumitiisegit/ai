package com.aihub.config;

import com.aihub.model.QuizQuestion;
import com.aihub.model.User;
import com.aihub.repository.QuizQuestionRepository;
import com.aihub.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.List;

/**
 * Seeds mock data for local prototype: one user and quiz questions.
 */
@Configuration
public class DataSeeder {

    @Bean
    public CommandLineRunner seedData(UserRepository userRepository, QuizQuestionRepository questionRepository) {
        return args -> {
            if (userRepository.count() == 0) {
                User user = new User();
                user.setEmail("demo@aihub.example");
                user.setName("Demo User");
                user.setPasswordHash("(prototype-no-password)");
                user.setSegment("everyday");
                user.setInterests(List.of("basics", "tools"));
                user.setTimeCommitment("ONE_TO_3H");
                userRepository.save(user);
            }

            if (questionRepository.count() == 0) {
                // Q1 – User type
                QuizQuestion q1 = new QuizQuestion();
                q1.setText("What best describes you?");
                q1.setType("single_choice");
                q1.setOptions(List.of(
                        "Everyday user (not very technical)",
                        "Developer (Java, .NET, etc.)",
                        "Parent or student",
                        "AI professional",
                        "Business / team leader",
                        "Investor or stock-analysis user"
                ));
                q1.setBranchKey("user_type");
                q1.setSortOrder(1);
                questionRepository.save(q1);

                // Q2 – Follow-up (branching placeholder; we show to everyone in prototype)
                QuizQuestion q2 = new QuizQuestion();
                q2.setText("Which technology stack do you use most?");
                q2.setType("single_choice");
                q2.setOptions(List.of("Java / Spring", ".NET", "Other"));
                q2.setBranchKey("developer_stack");
                q2.setSortOrder(2);
                questionRepository.save(q2);

                QuizQuestion q3 = new QuizQuestion();
                q3.setText("What are you most interested in? (choose up to 3)");
                q3.setType("multi_choice");
                q3.setOptions(List.of(
                        "Learn basics of AI",
                        "Practical AI for my job",
                        "AI-powered tools (writing, coding, design, etc.)",
                        "AI games for kids",
                        "Latest AI news & research",
                        "AI for business / operations",
                        "Stock-related AI analysis"
                ));
                q3.setBranchKey("interests");
                q3.setSortOrder(3);
                questionRepository.save(q3);

                QuizQuestion q4 = new QuizQuestion();
                q4.setText("How much time can you spend per week?");
                q4.setType("single_choice");
                q4.setOptions(List.of(
                        "Less than 1 hour",
                        "1–3 hours",
                        "3–5 hours",
                        "5+ hours"
                ));
                q4.setBranchKey("time");
                q4.setSortOrder(4);
                questionRepository.save(q4);
            }
        };
    }
}
