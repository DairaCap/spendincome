package com.spendincomes.models;
import java.time.LocalDate;

import lombok.Data;

@Data
public class SpendingResume {
    private String name;
    private LocalDate date;
    private double budget;
    private double spent;
    private boolean isCurrent;
}
