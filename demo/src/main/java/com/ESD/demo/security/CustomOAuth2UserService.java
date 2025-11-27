package com.ESD.demo.security;

import com.ESD.demo.model.Student;
import com.ESD.demo.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.oauth2.client.userinfo.DefaultOAuth2UserService;
import org.springframework.security.oauth2.client.userinfo.OAuth2UserRequest;
import org.springframework.security.oauth2.core.OAuth2AuthenticationException;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class CustomOAuth2UserService extends DefaultOAuth2UserService {

    @Autowired
    private StudentRepository studentRepository;

    @Override
    public OAuth2User loadUser(OAuth2UserRequest userRequest) throws OAuth2AuthenticationException {
        OAuth2User oauth2User = super.loadUser(userRequest);

        String email = oauth2User.getAttribute("email");
        String name = oauth2User.getAttribute("name");

        Optional<Student> studentOptional = studentRepository.findByEmail(email);
        if (studentOptional.isEmpty()) {
            Student newStudent = new Student();
            newStudent.setEmail(email);
            // Split name into first and last name
            String[] nameParts = name.split(" ", 2);
            newStudent.setFirstName(nameParts[0]);
            if (nameParts.length > 1) {
                newStudent.setLastName(nameParts[1]);
            }
            studentRepository.save(newStudent);
        }

        return oauth2User;
    }
}
