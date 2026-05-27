package com.spendincomes.daos.implement;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.EmptyResultDataAccessException;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

import com.spendincomes.daos.interfaces.SpendingDao;
import com.spendincomes.models.Spending;
import com.spendincomes.models.SpendingResume;

@Repository
public class SpendingDaoImp implements SpendingDao {

    @Autowired
    private JdbcTemplate jdbcTemplate;

    @Override
    public Spending saveSpending(Spending spending) {
        String sql = "INSERT INTO spending (name, amount, description, limit_date, payment_date, paid, category_id,type) VALUES (?, ?, ?, ? ,? ,? ,?, ?) RETURNING id";

        Long newId = jdbcTemplate.queryForObject(
                sql,
                Long.class,
                spending.getName(),
                spending.getAmount(),
                spending.getDescription(),
                spending.getLimit_date(),
                spending.getPayment_date(),
                spending.isPaid(),
                spending.getCategory_id(),
                spending.getType()
        // spending.getUser_id()
        );
        spending.setId(newId);
        return spending;
    }

    @Override
    public List<Spending> findAllSpendings() {
        String sql = "SELECT * FROM spending";
        return jdbcTemplate.query(sql, (rs, rowNum) -> {
            Spending spending = new Spending();
            spending.setId(rs.getLong("id"));
            spending.setName(rs.getString("name"));
            spending.setAmount(rs.getDouble("amount"));
            spending.setDescription(rs.getString("description"));
            spending.setLimit_date(rs.getDate("limit_date"));
            spending.setPayment_date(rs.getDate("payment_date"));
            spending.setPaid(rs.getBoolean("paid"));
            spending.setCategory_id(rs.getLong("category_id"));
            spending.setType(rs.getString("type"));
            // spending.setUser_id(rs.getLong("user_id"));
            return spending;
        });

    }

    @Override
    public void deleteSpending(Long spendingID) {
        String sql = "DELETE FROM spending WHERE id = ?";
        jdbcTemplate.update(sql, spendingID);
    }

    @Override
    public Spending updateSpending(Long spendingID, Spending spending) {

        String sql = "UPDATE spending SET name = ?, amount = ?, description = ?, "
                + "limit_date = ?, payment_date = ?, paid = ?, "
                + "category_id = ?, type = ? "
                + "WHERE id = ? RETURNING *";

        return jdbcTemplate.queryForObject(sql, (rs, rowNum) -> {
            Spending s = new Spending();
            s.setId(rs.getLong("id"));
            s.setName(rs.getString("name"));
            s.setAmount(rs.getDouble("amount"));
            s.setDescription(rs.getString("description"));
            s.setLimit_date(rs.getDate("limit_date"));
            s.setPayment_date(rs.getDate("payment_date"));
            s.setPaid(rs.getBoolean("paid"));
            s.setCategory_id(rs.getLong("category_id"));
            s.setType(rs.getString("type"));
            // s.setUser_id(rs.getLong("user_id"));
            return s;
        },
                spending.getName(),
                spending.getAmount(),
                spending.getDescription(),
                spending.getLimit_date(),
                spending.getPayment_date(),
                spending.isPaid(),
                spending.getCategory_id(),
                spending.getType(),
                // spending.getUser_id(),
                spendingID);
    }

    @Override
    public Optional<Spending> findById(Long id) {
        String sql = "SELECT * FROM spending WHERE id = ?";

        try {
            Spending spending = jdbcTemplate.queryForObject(sql, (rs, rowNum) -> {
                Spending s = new Spending();
                s.setId(rs.getLong("id"));
                s.setName(rs.getString("name"));
                s.setAmount(rs.getDouble("amount"));
                s.setDescription(rs.getString("description"));
                s.setLimit_date(rs.getDate("limit_date"));
                s.setPayment_date(rs.getDate("payment_date"));
                s.setPaid(rs.getBoolean("paid"));
                s.setCategory_id(rs.getLong("category_id"));
                s.setType(rs.getString("type"));

                return s;
            }, id);

            return Optional.of(spending);

        } catch (EmptyResultDataAccessException e) {
            return Optional.empty();
        }
    }

    @Override
    // Método para calcular el total de gastos pagados en un mes específico
    public long totalSpendings(LocalDate date) {
        String sql = "SELECT SUM(amount) FROM spending WHERE EXTRACT(MONTH FROM payment_date) = EXTRACT(MONTH FROM ?) AND EXTRACT(YEAR FROM payment_date) = EXTRACT(YEAR FROM ?) AND paid = TRUE";
        return jdbcTemplate.queryForObject(sql, Long.class, date, date);
    }

    @Override
    // Método para calcular el total de gastos pendientes en un mes específico
    public long totalMissingSpendings(LocalDate date) {
        String sql = "SELECT SUM(amount) FROM spending WHERE EXTRACT(MONTH FROM limit_date) = EXTRACT(MONTH FROM ?) AND EXTRACT(YEAR FROM limit_date) = EXTRACT(YEAR FROM ?) AND paid = FALSE";
        return jdbcTemplate.queryForObject(sql, Long.class, date, date);
    }

    @Override
    // Método para calcular el total de gastos pagados o pendientes en un rango de
    // fechas
    public long totalSpendingsByDate(LocalDate date, LocalDate endDate, boolean paid) {
        String sql = "SELECT COALESCE(SUM(amount), 0) FROM spending WHERE payment_date BETWEEN ? AND ? AND paid = ?";
        return jdbcTemplate.queryForObject(sql, Long.class, date, endDate, paid);
    }

    @Override
    public List<SpendingResume> getSpendingResumePerDay(LocalDate starDate, LocalDate endDate) {
        String sql = "SELECT dias.dia::date AS dia, COALESCE(SUM(s.amount), 0) AS total_dia " +
                "FROM (SELECT generate_series(?::date, ?::date, '1 day'::interval) AS dia) AS dias " +
                "LEFT JOIN spending s ON DATE_TRUNC('day', s.payment_date)::date = dias.dia " +
                "AND s.paid = TRUE " +
                "GROUP BY dias.dia " +
                "ORDER BY dias.dia";
        return jdbcTemplate.query(sql, (rs, rowNum) -> {
            SpendingResume resume = new SpendingResume();
            resume.setDate(rs.getDate("dia").toLocalDate());
            resume.setSpent(rs.getDouble("total_dia"));
            return resume;
        }, starDate, endDate);
    }

    @Override
    public List<SpendingResume> getSpendingResumePerWeek(LocalDate starDate, LocalDate endDate) {
        String sql = "SELECT DATE_TRUNC('week', payment_date)::date AS semana, SUM(amount) AS total_semana FROM spending WHERE payment_date BETWEEN ? AND ? AND paid = TRUE GROUP BY DATE_TRUNC('week', payment_date)::date ORDER BY semana ";
        return jdbcTemplate.query(sql, (rs, rowNum) -> {
            SpendingResume resume = new SpendingResume();
            resume.setDate(rs.getDate("semana").toLocalDate());
            resume.setSpent(rs.getDouble("total_semana"));
            return resume;
        }, starDate, endDate);
    }

    @Override
    public List<SpendingResume> getSpendingResumePerMonth(LocalDate startDate, LocalDate endDate) {
        // 1. Cambiamos el alias a "mes" para que coincida con rs.getDate("mes")
        // 2. Usamos cast explícito ::date en los parámetros ?
        String sql = "SELECT meses.mes::date AS mes, COALESCE(SUM(s.amount), 0) AS total_mes " +
                "FROM (SELECT generate_series(?::date, ?::date, '1 month'::interval) AS mes) AS meses " +
                "LEFT JOIN spending s ON DATE_TRUNC('month', s.payment_date)::date = meses.mes " +
                "AND s.paid = TRUE " +
                "GROUP BY meses.mes " +
                "ORDER BY meses.mes";

        return jdbcTemplate.query(sql, (rs, rowNum) -> {
            SpendingResume resume = new SpendingResume();
            // Usamos el nombre de columna "mes" que definimos arriba
            resume.setDate(rs.getDate("mes").toLocalDate());
            // Usamos el nombre de columna "total_mes"
            resume.setSpent(rs.getDouble("total_mes"));
            return resume;
        }, startDate, endDate);
    }

    @Override
    public List<SpendingResume> getSpendingResumePerYear(LocalDate starDate, LocalDate endDate) {
        // Usamos DATE_TRUNC en la serie para que los años generados sean siempre
        // YYYY-01-01
        String sql = "SELECT anios.anio::date AS anio, COALESCE(SUM(s.amount), 0) AS total_anio " +
                "FROM (SELECT DATE_TRUNC('year', generate_series(?::date, ?::date, '1 year'::interval)) AS anio) AS anios "
                +
                "LEFT JOIN spending s ON DATE_TRUNC('year', s.payment_date) = anios.anio " +
                "AND s.paid = TRUE " +
                "GROUP BY anios.anio " +
                "ORDER BY anios.anio";

        return jdbcTemplate.query(sql, (rs, rowNum) -> {
            SpendingResume resume = new SpendingResume();
            resume.setDate(rs.getDate("anio").toLocalDate());
            // Seteamos el nombre como el año (ej. "2025") para que el front lo use fácil
            resume.setName(String.valueOf(resume.getDate().getYear()));
            resume.setSpent(rs.getDouble("total_anio"));
            return resume;
        }, starDate, endDate);
    }

}
