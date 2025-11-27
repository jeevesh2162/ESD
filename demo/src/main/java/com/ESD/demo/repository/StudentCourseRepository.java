package com.ESD.demo.repository;

import com.ESD.demo.model.Student;
import com.ESD.demo.model.StudentCourse;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface StudentCourseRepository extends JpaRepository<StudentCourse, Long> {
    List<StudentCourse> findByStudent(Student student);
    void deleteByStudent(Student student);
}
