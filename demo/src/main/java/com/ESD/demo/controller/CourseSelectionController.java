package com.ESD.demo.controller;

import com.ESD.demo.model.Course;
import com.ESD.demo.model.Student;
import com.ESD.demo.model.StudentCourse;
import com.ESD.demo.repository.StudentRepository;
import com.ESD.demo.service.CourseSelectionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/courses")
public class CourseSelectionController {

    @Autowired
    private CourseSelectionService courseSelectionService;

    @Autowired
    private StudentRepository studentRepository;

    @GetMapping
    public List<Course> getAllCourses() {
        return courseSelectionService.getAllCourses();
    }

    @GetMapping("/selection")
    public ResponseEntity<?> getSelection(@AuthenticationPrincipal OAuth2User principal) {
        if (principal == null)
            return ResponseEntity.status(401).build();
        String email = principal.getAttribute("email");
        Student student = studentRepository.findByEmail(email).orElseThrow();

        List<StudentCourse> selection = courseSelectionService.getSelectionForStudent(student);
        if (selection == null || selection.isEmpty()) {
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.ok(selection);
    }

    @GetMapping("/me")
    public ResponseEntity<?> getCurrentUser(@AuthenticationPrincipal OAuth2User principal) {
        if (principal == null)
            return ResponseEntity.status(401).build();
        String email = principal.getAttribute("email");
        Student student = studentRepository.findByEmail(email).orElseThrow();
        return ResponseEntity.ok(student);
    }

    @PostMapping("/selection")
    public ResponseEntity<?> submitSelection(@AuthenticationPrincipal OAuth2User principal,
            @RequestBody Map<String, List<Long>> body) {
        if (principal == null)
            return ResponseEntity.status(401).build();
        String email = principal.getAttribute("email");

        try {
            courseSelectionService.submitSelection(email, body.get("courseIds"));
            return ResponseEntity.ok("Selection saved successfully");
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body("An error occurred: " + e.getMessage());
        }
    }
}
