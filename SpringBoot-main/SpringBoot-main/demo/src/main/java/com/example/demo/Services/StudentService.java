package com.example.demo.Services;

import java.util.List;
import java.util.Optional;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.demo.Model.Chamber;
import com.example.demo.Repositrory.StudentRepository;
import com.example.demo.StudentDto.StudentDto;
@Service
public class StudentService {
    @Autowired
    private  StudentRepository stdResp;

    public Chamber getStudent(Integer id ) {
        Optional<Chamber> std=this.stdResp.findById(id);
        // System.out.println(std.get());
        if (std.isPresent()) {
            return std.get();
        }
        return null;
    }

    public Chamber save (Chamber std) {
        return this.stdResp.save(std);
    }

    public String delete(Integer id) {
        this.stdResp.deleteById(id);
        return "Deleted has been Successfully ";
    }

    public  List<StudentDto> getStudents () {
       List<Chamber> stds=this.stdResp.findAll();
       List<StudentDto> stdsDto= new java.util.ArrayList<>();
       for(int i =0 ; i<stds.size() ; i++) {
              StudentDto std = new StudentDto(stds.get(i));
              stdsDto.add(std);
        
       }
       return stdsDto;
    }

    public Chamber updateStudent( Chamber data) {
        if (data.getId() !=null) {
            Optional<Chamber> std=this.stdResp.findById(data.getId());
            if (std.isPresent()) {
                this.stdResp.save(data);
                return data;

            }
            return null;
        }
        return null;
    }
    

    public String deleteStudent(Integer id ) {
        Optional<Chamber> std=this.stdResp.findById(id);
        if (std.isPresent()) {
            this.stdResp.deleteById(id);
            return "Deleted has been Successfully ";
        } else {
            return "Student not found";
        }
    } 
}
