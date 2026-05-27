package com.spendincomes.daos.interfaces;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Repository;

import com.spendincomes.models.Income;
import com.spendincomes.models.IncomeResume;

@Repository
public interface IncomeDao {
    public Income saveIncome(Income income);

    public List<Income> findAllIncomes();

    public void deleteIncome(Long incomeID);

    public Income updateIncome(Long incomeID, Income income);

    public Optional<Income> findById(Long id);

    public List<Income> monthIncomes();

    public long totalIncomes(LocalDate date);

    public long totalMissingIncomes(LocalDate date);

    public long totalIncomesByDate(LocalDate date, LocalDate endDate, boolean paid);

    public List<IncomeResume> getIncomeResumePerDay(LocalDate startDate, LocalDate endDate);

    public List<IncomeResume> getIncomeResumePerWeek(LocalDate startDate, LocalDate endDate);

    public List<IncomeResume> getIncomeResumePerMonth(LocalDate startDate, LocalDate endDate);

    public List<IncomeResume> getIncomeResumePerYear(LocalDate startDate, LocalDate endDate);

}