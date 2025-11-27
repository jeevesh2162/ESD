package com.ESD.demo.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Course {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "course_id")
    private Long courseId;

    @Column(name = "course_code", unique = true, nullable = false)
    private String courseCode;

    @Column(nullable = false)
    private String name;

    private String description;

    @Column(name = "year")
    private Integer year;

    @Column(name = "term")
    private String term;

    @ManyToOne
    @JoinColumn(name = "faculty_id")
    private Employee faculty;

    private Integer credits;

    private Integer capacity;

    @OneToMany(mappedBy = "course", fetch = FetchType.EAGER)
    private List<CoursePrerequisite> prerequisites;
}
