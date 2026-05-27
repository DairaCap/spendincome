package com.spendincomes.services.interfaces;

import java.time.LocalDate;
import java.util.List;

import com.spendincomes.models.Income;
import com.spendincomes.models.IncomeResume;

public interface IncomeService {
    Income saveIncome(Income income);

    List<Income> getAllIncomes();

    void deleteIncome(Long incomeID);

    Income updateIncome(Long id, Income incomeDetails);

    Income findById(Long id);

    List<Income> monthIncomes();

    long totalIncomes(LocalDate date);

    long totalMissingIncomes(LocalDate date);

    long totalIncomesByDate(LocalDate date, boolean paid, String type);

    List<IncomeResume> getIncomeResumePerPeriod(LocalDate date, String period);

}
