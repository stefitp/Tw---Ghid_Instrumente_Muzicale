
-- =====================================================
-- MUSICGUIDE - ETAPA 11
-- Baza de date MariaDB
-- Autentificare si separarea datelor utilizatorilor
-- =====================================================

SET NAMES utf8mb4;

CREATE DATABASE IF NOT EXISTS musicguide
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE musicguide;


-- =====================================================
-- 1. TABELA USERS
-- =====================================================

CREATE TABLE IF NOT EXISTS users (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    nume VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    parola_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;


-- =====================================================
-- 2. TABELA CATEGORII
-- =====================================================

CREATE TABLE IF NOT EXISTS categorii (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    nume VARCHAR(50) NOT NULL UNIQUE
) ENGINE=InnoDB;


-- =====================================================
-- 3. TABELA INSTRUMENTE
-- =====================================================

CREATE TABLE IF NOT EXISTS instrumente (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id INT UNSIGNED NOT NULL,
    categorie_id INT UNSIGNED NULL,
    nume VARCHAR(100) NOT NULL,
    familie ENUM('coarde', 'suflat', 'percutie') NOT NULL,
    invatat BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_instrumente_user
        FOREIGN KEY (user_id)
        REFERENCES users(id)
        ON DELETE CASCADE,

    CONSTRAINT fk_instrumente_categorie
        FOREIGN KEY (categorie_id)
        REFERENCES categorii(id)
        ON DELETE SET NULL,

    INDEX idx_instrumente_user (user_id)
) ENGINE=InnoDB;


-- =====================================================
-- 4. DATE INITIALE - UTILIZATORI DEMO
-- Parola pentru amandoi: parola123
-- Hash bcrypt, cost 10
-- =====================================================

INSERT INTO users (id, nume, email, parola_hash)
VALUES
(1, 'Ana Demo', 'ana@musicguide.local',
 '$2b$10$HFA5AEE1YiIQ3gqqta6b9.yxY9arLAxWj9EVfMuje3PeDMuipcoEC'),
(2, 'Bogdan Demo', 'bogdan@musicguide.local',
 '$2b$10$HFA5AEE1YiIQ3gqqta6b9.yX9arLAxWj9EVfMuje3PeDMuipcoEC');


-- =====================================================
-- 5. DATE INITIALE - CATEGORII
-- =====================================================

INSERT INTO categorii (nume)
VALUES
('Acoustic'),
('Electric'),
('Digital');


-- =====================================================
-- 6. DATE INITIALE - INSTRUMENTE
-- =====================================================

INSERT INTO instrumente
(user_id, categorie_id, nume, familie, invatat)
VALUES
-- Instrumentele Anei
(1, 1, 'Classical Guitar', 'coarde', FALSE),
(1, 1, 'Acoustic Piano', 'coarde', TRUE),
(1, 1, 'Tenor Saxophone', 'suflat', FALSE),

-- Instrumentele lui Bogdan
(2, 2, 'Electric Guitar', 'coarde', TRUE),
(2, 3, 'Digital Piano', 'coarde', FALSE),
(2, 1, 'Acoustic Drum Kit', 'percutie', FALSE);
