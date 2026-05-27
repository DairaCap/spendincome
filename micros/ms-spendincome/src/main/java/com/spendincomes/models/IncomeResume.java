package com.spendincomes.models;

import java.time.LocalDate;

import lombok.Data;

@Data
public class IncomeResume {
    private String name;
    private LocalDate date;
    private double income;
    private double spent;
    private boolean isCurrent;
}