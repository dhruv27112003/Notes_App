package com.example.notes_backend;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
public class NotesBackendApplication {

    public static void main(String[] args) {
        SpringApplication.run(NotesBackendApplication.class, args);
    }

    @Bean
    CommandLineRunner test(
            @Value("${spring.data.mongodb.uri:NOT_FOUND}") String uri,
            @Value("${SPRING_DATA_MONGODB_URI:NOT_FOUND}") String env) {

        return args -> {
            System.out.println("spring.data.mongodb.uri = " + uri);
            System.out.println("SPRING_DATA_MONGODB_URI = " + env);
        };
    }
}