package com.ESD.demo.config;

import com.ESD.demo.model.Course;
import com.ESD.demo.model.CoursePrerequisite;
import com.ESD.demo.model.Employee;
import com.ESD.demo.repository.CoursePrerequisiteRepository;
import com.ESD.demo.repository.CourseRepository;
import com.ESD.demo.repository.EmployeeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private CourseRepository courseRepository;

    @Autowired
    private EmployeeRepository employeeRepository;

    @Autowired
    private CoursePrerequisiteRepository coursePrerequisiteRepository;

    @Override
    public void run(String... args) throws Exception {
        if (courseRepository.count() > 0)
            return;

        Employee e1 = new Employee(null, "Dr.", "Smith", "smith@example.com", "Professor", null, "CS");
        Employee e2 = new Employee(null, "Dr.", "Jones", "jones@example.com", "Professor", null, "CS");
        Employee e3 = new Employee(null, "Dr.", "Alan", "alan@example.com", "Professor", null, "CS");
        employeeRepository.saveAll(Arrays.asList(e1, e2, e3));

        // Create Courses
        // Course(id, code, name, description, year, term, faculty, credits, capacity)
        Course c1 = new Course(null, "CS101", "Intro to CS", "Basics of CS", 2023, "Fall", e1, 4, 60);
        Course c2 = new Course(null, "CS102", "Data Structures", "Advanced structures", 2024, "Spring", e1, 4, 60);
        Course c3 = new Course(null, "CS201", "Algorithms", "Complex algos", 2024, "Fall", e2, 4, 60);
        Course c4 = new Course(null, "CS202", "Operating Systems", "OS internals", 2024, "Fall", e3, 4, 60);
        Course c5 = new Course(null, "CS301", "Databases", "SQL and NoSQL", 2024, "Spring", e3, 4, 60);
        Course c6 = new Course(null, "CS302", "Networks", "TCP/IP", 2024, "Spring", e2, 4, 60);
        Course c7 = new Course(null, "CS401", "AI", "Artificial Intelligence", 2024, "Fall", e1, 4, 60);
        Course c8 = new Course(null, "CS402", "Machine Learning", "ML models", 2025, "Spring", e1, 4, 60);

        // Save base courses first
        courseRepository.saveAll(Arrays.asList(c1, c2, c3, c4, c5, c6, c7, c8));

        // Set Prerequisites
        // Data Structures requires Intro to CS
        savePrerequisite(c2, c1, "Requires Intro to CS");

        // Algorithms requires Data Structures
        savePrerequisite(c3, c2, "Requires Data Structures");

        // ML requires AI
        savePrerequisite(c8, c7, "Requires AI");
    }

    private void savePrerequisite(Course course, Course prerequisite, String description) {
        CoursePrerequisite cp = new CoursePrerequisite();
        cp.setCourse(course);
        cp.setPrerequisite(prerequisite);
        cp.setDescription(description);
        coursePrerequisiteRepository.save(cp);
    }
}
