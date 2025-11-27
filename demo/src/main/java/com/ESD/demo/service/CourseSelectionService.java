package com.ESD.demo.service;

import com.ESD.demo.model.Course;
import com.ESD.demo.model.Student;
import com.ESD.demo.model.StudentCourse;
import com.ESD.demo.repository.CoursePrerequisiteRepository;
import com.ESD.demo.repository.CourseRepository;
import com.ESD.demo.repository.StudentCourseRepository;
import com.ESD.demo.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class CourseSelectionService {

    @Autowired
    private CourseRepository courseRepository;

    @Autowired
    private StudentCourseRepository studentCourseRepository;

    @Autowired
    private StudentRepository studentRepository;

    @Autowired
    private CoursePrerequisiteRepository coursePrerequisiteRepository;

    public List<Course> getAllCourses() {
        return courseRepository.findAll();
    }

    public List<StudentCourse> getSelectionForStudent(Student student) {
        // Assuming we want all courses for the student, or filter by current term if
        // needed
        return studentCourseRepository.findAll().stream()
                .filter(sc -> sc.getStudent().getStudentId().equals(student.getStudentId()))
                .collect(Collectors.toList());
        // Note: Better to add findByStudent in StudentCourseRepository
    }

    @Transactional
    public void submitSelection(String studentEmail, List<Long> courseIds) {
        Student student = studentRepository.findByEmail(studentEmail)
                .orElseThrow(() -> new RuntimeException("Student not found"));

        if (courseIds.size() < 4 || courseIds.size() > 6) {
            throw new IllegalArgumentException("You must select between 4 and 6 courses.");
        }

        List<Course> selectedCourses = courseRepository.findAllById(courseIds);
        if (selectedCourses.size() != courseIds.size()) {
            throw new IllegalArgumentException("Invalid course IDs provided.");
        }

        // TODO: Implement Prerequisite Check using CoursePrerequisiteRepository
        // For now, skipping prerequisite check to get the basic flow working

        // Save Selection
        // First, clear existing selection for this term (simplified logic)
        // In a real app, we might want to update or check for duplicates

        // For this demo, we'll just save new entries
        for (Course course : selectedCourses) {
            StudentCourse sc = new StudentCourse();
            sc.setStudent(student);
            sc.setCourse(course);
            studentCourseRepository.save(sc);
        }
    }
}
