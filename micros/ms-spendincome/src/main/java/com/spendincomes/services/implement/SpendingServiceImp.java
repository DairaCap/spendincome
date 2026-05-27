package com.spendincomes.services.implement;

import java.time.LocalDate;
import java.time.format.TextStyle;
import java.time.temporal.TemporalAdjusters;
import java.util.List;
import java.util.Locale;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.spendincomes.daos.interfaces.SpendingDao;
import com.spendincomes.models.Spending;
import com.spendincomes.models.SpendingResume;
import com.spendincomes.services.interfaces.SpendingService;

@Service
public class SpendingServiceImp implements SpendingService {

    @Autowired
    private SpendingDao spendingDao;

    @Override
    public Spending saveSpending(Spending payment) {
        return spendingDao.saveSpending(payment);
    }

    @Override
    public List<Spending> getAllSpendings() {
        return spendingDao.findAllSpendings();
    }

    @Override
    public void deleteSpending(Long spendingID) {
        spendingDao.deleteSpending(spendingID);
    }

    @Override
    public Spending updateSpending(Long spendingID, Spending spending) {
        return spendingDao.updateSpending(spendingID, spending);
    }

    @Override
    public Spending findById(Long id) {
        return spendingDao.findById(id).orElse(null);
    }

    @Override
    public long totalSpendings(LocalDate date) {
        return spendingDao.totalSpendings(date);
    }

    @Override
    public long totalMissingSpendings(LocalDate date) {
        return spendingDao.totalMissingSpendings(date);
    }

    @Override
    public long totalSpendingsByDate(LocalDate date, boolean paid, String type) {
        LocalDate firstDay;
        LocalDate lastDay;
        switch (type) {
            case "monthly" -> {
                firstDay = date.withDayOfMonth(1);
                lastDay = date.with(TemporalAdjusters.lastDayOfMonth());
            }
            case "yearly" -> {
                firstDay = date.withDayOfYear(1);
                lastDay = date.with(TemporalAdjusters.lastDayOfYear());
            }
            case "weekly" -> {
                firstDay = date.with(TemporalAdjusters.previousOrSame(java.time.DayOfWeek.MONDAY));
                lastDay = date.with(TemporalAdjusters.nextOrSame(java.time.DayOfWeek.SUNDAY));
            }
            default -> {
                firstDay = date;
                lastDay = date;
            }
        }
        return spendingDao.totalSpendingsByDate(firstDay, lastDay, paid);

    }

    @Override
    public List<SpendingResume> getSpendingResumePerPeriod(LocalDate date, String period) {
        LocalDate firstDay;
        LocalDate lastDay;
        List<SpendingResume> resume = null;
        switch (period) {
            case "monthly" -> {
                // .withDayOfYear(1) nos lleva al 1 de enero de ese año
                firstDay = date.withDayOfYear(1);

                // lastDayOfYear() nos lleva al 31 de diciembre de ese año
                lastDay = date.with(TemporalAdjusters.lastDayOfYear());

                resume = spendingDao.getSpendingResumePerMonth(firstDay, lastDay);

                for (SpendingResume r : resume) {
                    // Usamos TextStyle.FULL para que diga "JANUARY", "FEBRUARY", etc.
                    String nombreMes = r.getDate().getMonth()
                            .getDisplayName(TextStyle.SHORT, Locale.forLanguageTag("es-ES"))
                            .toUpperCase();
                    r.setName(nombreMes);
                }
            }
            case "yearly" -> {

                lastDay = date.with(TemporalAdjusters.lastDayOfYear());
                firstDay = lastDay.minusYears(5);
                resume = spendingDao.getSpendingResumePerYear(firstDay, lastDay);
                for (SpendingResume r : resume) {
                    r.setName(String.valueOf(r.getDate().getYear()));
                }
            }
            case "weekly" -> {
                firstDay = date.with(TemporalAdjusters.previousOrSame(java.time.DayOfWeek.MONDAY));
                lastDay = date.with(TemporalAdjusters.nextOrSame(java.time.DayOfWeek.SUNDAY));
                resume = spendingDao.getSpendingResumePerDay(firstDay, lastDay);
                for (SpendingResume r : resume) {
                    r.setName(String.valueOf(r.getDate().getDayOfMonth()));
                }
            }
            default -> {
                firstDay = date;
                lastDay = date;
                resume = spendingDao.getSpendingResumePerDay(firstDay, lastDay);
                for (SpendingResume r : resume) {
                    r.setName(String.valueOf(r.getDate().getDayOfMonth()));
                }
            }
        }
        return resume;

    }
}
