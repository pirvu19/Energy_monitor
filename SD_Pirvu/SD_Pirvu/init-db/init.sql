-- ------------------------------
-- CREARE BAZE DE DATE
-- ------------------------------
CREATE DATABASE IF NOT EXISTS mydb1;
CREATE DATABASE IF NOT EXISTS mydb2;

-- ==============================
--      STRUCTURA MYDB1
--  (folosită de auth + user)
-- ==============================
USE mydb1;

-- 🔹 tabel pentru roluri
CREATE TABLE IF NOT EXISTS role (
                                    id BIGINT AUTO_INCREMENT PRIMARY KEY,
                                    name VARCHAR(255) NOT NULL UNIQUE
    );

-- 🔹 tabel pentru utilizatori
CREATE TABLE IF NOT EXISTS users (
                                     id BIGINT AUTO_INCREMENT PRIMARY KEY,
                                     name VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    time_stamp DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    role_id BIGINT,
    FOREIGN KEY (role_id) REFERENCES role(id)
    );

-- 🔹 roluri implicite
INSERT INTO role (name) VALUES ('USER'), ('ADMIN')
    ON DUPLICATE KEY UPDATE name = name;

-- 🔹 utilizatori de test (parola e exemplificativă; trebuie criptată în aplicație)
INSERT INTO users (name, email, password, role_id)
VALUES
    ('Admin', 'admin@example.com', '$2a$10$uGZkVn6T3uYPmO7Qp63I6eUj9bQn81wEDsmYxTq6hY8S/JxgEBQk6', 2),
    ('Dede', 'dede@example.com', '$2a$10$uGZkVn6T3uYPmO7Qp63I6eUj9bQn81wEDsmYxTq6hY8S/JxgEBQk6', 1);

-- Parola pentru ambii utilizatori este: "password"


-- ==============================
--      STRUCTURA MYDB2
--  (folosită de device-service)
-- ==============================
USE mydb2;

-- 🔹 tabel pentru device-uri
CREATE TABLE IF NOT EXISTS devices (
                                       id BIGINT AUTO_INCREMENT PRIMARY KEY,
                                       name VARCHAR(100) NOT NULL,
    max_consumption FLOAT NOT NULL,
    user_id BIGINT
    );

-- 🔹 câteva înregistrări de test
INSERT INTO devices (name, max_consumption, user_id) VALUES
                                                         ('iPhone', 90, 1),
                                                         ('Asus', 120, 1),
                                                         ('Samsung Galaxy', 100, 2),
                                                         ('Smart Lamp', 25, 2);


-- ==============================
--      STRUCTURA MYDB3
--  (folosită de monitoring-service)
-- ==============================
CREATE DATABASE IF NOT EXISTS mydb3;
USE mydb3;

CREATE TABLE IF NOT EXISTS hourly_consumption (
                                                  id BIGINT AUTO_INCREMENT PRIMARY KEY,
                                                  device_id BIGINT NOT NULL,
                                                  hour DATETIME NOT NULL,
                                                  total_consumption DOUBLE NOT NULL
);
