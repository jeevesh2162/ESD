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
        initEmployees();
        initCourses();
        initPrerequisites();
    }

    private void initEmployees() {
        if (employeeRepository.count() == 0) {
            Employee e1 = new Employee(null, "Dr.", "Smith", "smith@example.com", "Professor", null, "CS");
            Employee e2 = new Employee(null, "Dr.", "Jones", "jones@example.com", "Professor", null, "CS");
            Employee e3 = new Employee(null, "Dr.", "Alan", "alan@example.com", "Professor", null, "CS");
            employeeRepository.saveAll(Arrays.asList(e1, e2, e3));
        }
    }

    private void initCourses() {
        if (courseRepository.count() == 0) {
            Employee e1 = employeeRepository.findByEmail("smith@example.com");
            Employee e2 = employeeRepository.findByEmail("jones@example.com");
            Employee e3 = employeeRepository.findByEmail("alan@example.com");

            if (e1 == null || e2 == null || e3 == null) {
                System.out.println("Employees not found, skipping course initialization");
                return;
            }

            Course c1 = new Course(null, "CS101", "Intro to CS", "Basics of CS", 2023, "Fall", e1, 4, 60, null);
            Course c2 = new Course(null, "CS102", "Data Structures", "Advanced structures", 2024, "Spring", e1, 4, 60, null);
            Course c3 = new Course(null, "CS201", "Algorithms", "Complex algos", 2024, "Fall", e2, 4, 60, null);
            Course c4 = new Course(null, "CS202", "Operating Systems", "OS internals", 2024, "Fall", e3, 4, 60, null);
            Course c5 = new Course(null, "CS301", "Databases", "SQL and NoSQL", 2024, "Spring", e3, 4, 60, null);
            Course c6 = new Course(null, "CS302", "Networks", "TCP/IP", 2024, "Spring", e2, 4, 60, null);
            Course c7 = new Course(null, "CS401", "AI", "Artificial Intelligence", 2024, "Fall", e1, 4, 60, null);
            Course c8 = new Course(null, "CS402", "Machine Learning", "ML models", 2025, "Spring", e1, 4, 60, null);

            courseRepository.saveAll(Arrays.asList(c1, c2, c3, c4, c5, c6, c7, c8));
        }
    }

    private void initPrerequisites() {
        if (coursePrerequisiteRepository.count() == 0) {
            Course c1 = courseRepository.findByCourseCode("CS101");
            Course c2 = courseRepository.findByCourseCode("CS102");
            Course c3 = courseRepository.findByCourseCode("CS201");
            Course c7 = courseRepository.findByCourseCode("CS401");
            Course c8 = courseRepository.findByCourseCode("CS402");
            Course c4 = courseRepository.findByCourseCode("CS202");
            Course c5 = courseRepository.findByCourseCode("CS301");

            if (c1 != null && c2 != null) savePrerequisite(c2, c1, "Requires Intro to CS");
            if (c2 != null && c3 != null) savePrerequisite(c3, c2, "Requires Data Structures");
            if (c2 != null && c4 != null) savePrerequisite(c4, c2, "Requires Data Structures");
            if (c3 != null && c5 != null) savePrerequisite(c5, c3, "Requires Algorithms");
            if (c7 != null && c8 != null) savePrerequisite(c8, c7, "Requires AI");
        }
    }

    private void savePrerequisite(Course course, Course prerequisite, String description) {
        CoursePrerequisite cp = new CoursePrerequisite();
        cp.setCourse(course);
        cp.setPrerequisite(prerequisite);
        cp.setDescription(description);
        coursePrerequisiteRepository.save(cp);
    }
}
