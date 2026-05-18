-- Campus Market Database Schema
-- MySQL 8.0+

CREATE DATABASE IF NOT EXISTS campus_market DEFAULT CHARSET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE campus_market;

-- Users table (WeChat login)
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  openid VARCHAR(64) NOT NULL UNIQUE,
  nickname VARCHAR(64) DEFAULT '',
  avatar_url VARCHAR(512) DEFAULT '',
  school VARCHAR(64) DEFAULT '',
  student_id VARCHAR(32) DEFAULT '',
  verify_status ENUM('unverified','pending','approved','rejected') DEFAULT 'unverified',
  verify_image VARCHAR(512) DEFAULT '',
  role ENUM('user','admin') DEFAULT 'user',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Categories table
CREATE TABLE categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(32) NOT NULL,
  icon VARCHAR(8) DEFAULT '📦',
  sort_order INT DEFAULT 0
) ENGINE=InnoDB;

-- Seed default categories
INSERT INTO categories (name, icon, sort_order) VALUES
('手机数码', '📱', 1),
('图书教材', '📚', 2),
('生活用品', '🏠', 3),
('服装饰品', '👔', 4),
('运动户外', '⚽', 5),
('美妆个护', '💄', 6),
('其他', '📦', 99);

-- Goods/Products table
CREATE TABLE goods (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(128) NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL,
  original_price DECIMAL(10,2) DEFAULT NULL,
  images JSON NOT NULL,
  category_id INT NOT NULL,
  `condition` ENUM('全新','九成新','八成新','六成新') DEFAULT '九成新',
  seller_id INT NOT NULL,
  status ENUM('on_sale','sold','off_shelf') DEFAULT 'on_sale',
  view_count INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (seller_id) REFERENCES users(id),
  FOREIGN KEY (category_id) REFERENCES categories(id),
  INDEX idx_status (status),
  INDEX idx_category (category_id),
  INDEX idx_seller (seller_id)
) ENGINE=InnoDB;

-- Favorites/Wishlist table
CREATE TABLE favorites (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  goods_id INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (goods_id) REFERENCES goods(id),
  UNIQUE KEY uk_user_goods (user_id, goods_id)
) ENGINE=InnoDB;

-- Comments table
CREATE TABLE comments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  goods_id INT NOT NULL,
  user_id INT NOT NULL,
  content VARCHAR(500) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (goods_id) REFERENCES goods(id),
  FOREIGN KEY (user_id) REFERENCES users(id),
  INDEX idx_goods (goods_id)
) ENGINE=InnoDB;

-- Messages table
CREATE TABLE messages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  from_user INT NOT NULL,
  to_user INT NOT NULL,
  content TEXT NOT NULL,
  goods_id INT DEFAULT NULL,
  is_read TINYINT(1) DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (from_user) REFERENCES users(id),
  FOREIGN KEY (to_user) REFERENCES users(id),
  FOREIGN KEY (goods_id) REFERENCES goods(id),
  INDEX idx_conversation (from_user, to_user),
  INDEX idx_to_read (to_user, is_read)
) ENGINE=InnoDB;
