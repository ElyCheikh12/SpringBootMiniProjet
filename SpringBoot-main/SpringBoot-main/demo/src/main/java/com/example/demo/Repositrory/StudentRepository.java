package com.example.demo.Repositrory;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.demo.Model.Chamber;

public interface StudentRepository extends JpaRepository<Chamber , Integer> {

}
