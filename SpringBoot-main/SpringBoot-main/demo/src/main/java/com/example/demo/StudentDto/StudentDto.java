package com.example.demo.StudentDto;

import com.example.demo.Model.Chamber;

public class StudentDto {

    private Integer id ;
    private String name;
 

  
    public  StudentDto(Chamber std) {
        this.id = std.getId();
        this.name = std.getName();
       
      
    }
    
 
    public StudentDto () {
        
    }

    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }


}
