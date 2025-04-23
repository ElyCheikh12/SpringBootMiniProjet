package com.example.demo.Controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.Model.Chamber;
import com.example.demo.Services.StudentService;
import com.example.demo.StudentDto.StudentDto;

import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.PutMapping;


@RestController
public class StudentController {

     @Autowired
     private StudentService studentService;
     @GetMapping("/getStudent/{id}")
    public Chamber getStudent(@PathVariable Integer id ) {
        return  this.studentService.getStudent(id);
    }

   @PostMapping("/saveStd")
    public Chamber save(@RequestBody Chamber stds) {
    return this.studentService.save(stds);
    }

     @DeleteMapping("/deleted")
    public String deleteStudent(@RequestParam Integer id ) {
        return this.studentService.delete(id);
        
    }

    @GetMapping("/getStudents")
    public List<StudentDto> getMethodName() {
        return this.studentService.getStudents();
    }

    @PutMapping("/updateStudent")
    public Chamber updateStudent( @RequestBody Chamber data) {
        return this.studentService.updateStudent(data);
    }

     @DeleteMapping("/deleteStudent/{id}")
    public String deleteStudents(@PathVariable Integer id) {
        return this.studentService.deleteStudent(id);
    }
    
}
