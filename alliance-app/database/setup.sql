-- Run this once to create the database.
-- Tables themselves are auto-created by Hibernate (ddl-auto: update) on first backend startup,
-- and data.sql seeds the demo user + policies automatically.

CREATE DATABASE IF NOT EXISTS alliance_insurance
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Optional: dedicated app user instead of root
-- CREATE USER 'alliance_app'@'localhost' IDENTIFIED BY 'change_me';
-- GRANT ALL PRIVILEGES ON alliance_insurance.* TO 'alliance_app'@'localhost';
-- FLUSH PRIVILEGES;
