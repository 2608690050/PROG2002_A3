-- ======================================
-- 🗂 Charity Events Database Initialization Script
-- ======================================

CREATE DATABASE IF NOT EXISTS charityevents_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE charityevents_db;

-- ✅ 关闭外键检查以避免删除顺序冲突
SET FOREIGN_KEY_CHECKS = 0;

-- ==========================
-- 删除旧表（按依赖顺序）
-- ==========================
DROP TABLE IF EXISTS registrations;
DROP TABLE IF EXISTS events;
DROP TABLE IF EXISTS categories;
DROP TABLE IF EXISTS organisations;

SET FOREIGN_KEY_CHECKS = 1;

-- ==========================
-- 创建 organisations 表
-- ==========================
CREATE TABLE organisations (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  contact_email VARCHAR(255),
  contact_phone VARCHAR(50),
  address TEXT,
  website VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ==========================
-- 创建 categories 表
-- ==========================
CREATE TABLE categories (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL UNIQUE,
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ==========================
-- 创建 events 表
-- ==========================
CREATE TABLE events (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  short_description VARCHAR(500),
  full_description TEXT,
  event_date DATE NOT NULL,
  event_time TIME,
  location VARCHAR(255) NOT NULL,
  address TEXT,
  city VARCHAR(100),
  state VARCHAR(100),
  postcode VARCHAR(20),
  category_id INT,
  organisation_id INT,
  ticket_price DECIMAL(10,2) DEFAULT 0.00,
  goal_amount DECIMAL(12,2) DEFAULT 0.00,
  raised_amount DECIMAL(12,2) DEFAULT 0.00,
  image_url VARCHAR(500),
  status ENUM('active','suspended','deleted') DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NULL DEFAULT NULL,
  CONSTRAINT fk_events_category FOREIGN KEY (category_id) REFERENCES categories(id),
  CONSTRAINT fk_events_org FOREIGN KEY (organisation_id) REFERENCES organisations(id)
);

-- ==========================
-- 创建 registrations 表（带自动计算总价的触发器）
-- ==========================
CREATE TABLE registrations (
  id INT PRIMARY KEY AUTO_INCREMENT,
  event_id INT NOT NULL,
  full_name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(50),
  num_tickets INT NOT NULL DEFAULT 1,
  registration_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  total_amount DECIMAL(10,2),
  CONSTRAINT fk_reg_event FOREIGN KEY (event_id) REFERENCES events(id)
);

-- ✅ 自动计算 total_amount 的触发器
DELIMITER //
CREATE TRIGGER trg_registrations_before_insert
BEFORE INSERT ON registrations
FOR EACH ROW
BEGIN
  DECLARE price DECIMAL(10,2);
  SELECT ticket_price INTO price FROM events WHERE id = NEW.event_id;
  SET NEW.total_amount = price * NEW.num_tickets;
END//
DELIMITER ;

DELIMITER //
CREATE TRIGGER trg_registrations_before_update
BEFORE UPDATE ON registrations
FOR EACH ROW
BEGIN
  DECLARE price DECIMAL(10,2);
  SELECT ticket_price INTO price FROM events WHERE id = NEW.event_id;
  SET NEW.total_amount = price * NEW.num_tickets;
END//
DELIMITER ;

-- ==========================
-- 插入数据
-- ==========================
INSERT INTO organisations (name, description, contact_email, contact_phone, address, website) VALUES
('City Hope Foundation','A foundation focused on health and education initiatives.','contact@cityhope.org','+61 2 1234 5678','123 Main St, Central City','https://cityhope.org'),
('Green Future Trust','Environmental projects and climate resilience.','hello@greenfuture.org','+61 2 8765 4321','77 Riverside Ave, Central City','https://greenfuture.org');

INSERT INTO categories (name, description) VALUES
('Fun Run','Community running events'),
('Gala','Formal dinner galas'),
('Auction','Silent or live auctions'),
('Concert','Benefit music concerts');

INSERT INTO events (name, short_description, full_description, event_date, event_time, location, address, city, state, postcode, category_id, organisation_id, ticket_price, goal_amount, raised_amount, image_url, status) VALUES
('Riverfront 5K Fun Run','A family-friendly 5K along the river.','Join runners of all levels to raise funds for youth health programs.', DATE_ADD(CURDATE(), INTERVAL 14 DAY),'09:00:00','Riverside Park','1 River Rd','Central City','NSW','2000',1,1,20.00,10000.00,2500.00,'https://images.unsplash.com/photo-1520975954732-35ddf9a39155','active'),
('Midnight Charity Gala','Black-tie evening with dinner.','An elegant evening supporting cancer research. Includes dinner and keynote.', DATE_ADD(CURDATE(), INTERVAL 30 DAY),'19:00:00','Grand Hall','50 King St','Central City','NSW','2000',2,1,150.00,50000.00,12800.00,'https://images.unsplash.com/photo-1521337587164-cf3f2b8bec4e','active'),
('Art for Good Auction','Bid on donated artworks.','Local artists donate pieces to fund scholarships.', DATE_ADD(CURDATE(), INTERVAL -10 DAY),'18:00:00','City Gallery','22 Art Ln','Central City','NSW','2000',3,1,0.00,20000.00,20000.00,'https://images.unsplash.com/photo-1520697222869-9f8e5f0a8c29','active'),
('Summer Sounds Benefit Concert','Outdoor concert featuring local bands.','Bring a picnic and enjoy live music for a cause.', DATE_ADD(CURDATE(), INTERVAL 45 DAY),'16:00:00','Harbour Park','9 Bay St','Harbour Town','NSW','2100',4,2,35.00,30000.00,5200.00,'https://images.unsplash.com/photo-1511379938547-c1f69419868d','active'),
('Coastal 10K Challenge','Competitive 10K with scenic views.','Raise funds for coastal cleanup initiatives.', DATE_ADD(CURDATE(), INTERVAL 7 DAY),'08:00:00','Coastal Track','88 Beach Rd','Seaside','NSW','2200',1,2,25.00,15000.00,4000.00,'https://images.unsplash.com/photo-1534367610401-9f19f1d6d9a1','active'),
('Harvest Charity Gala','Autumn-themed gala dinner.','Support local food banks via a festive evening.', DATE_ADD(CURDATE(), INTERVAL -40 DAY),'18:30:00','Civic Centre','10 Market St','Central City','NSW','2000',2,1,120.00,40000.00,31000.00,'https://images.unsplash.com/photo-1466978913421-dad2ebd01d17','active'),
('Books & Beyond Auction','Rare books auction.','Help build community libraries.', DATE_ADD(CURDATE(), INTERVAL 5 DAY),'17:00:00','Town Library','5 Read St','Central City','NSW','2000',3,1,10.00,12000.00,3500.00,'https://images.unsplash.com/photo-1519681393784-d120267933ba','active'),
('Harmony for Hope Concert','Choirs unite for charity.','An evening of choral music supporting mental health programs.', DATE_ADD(CURDATE(), INTERVAL 90 DAY),'19:30:00','Opera House','2 Theatre Rd','Harbour Town','NSW','2100',4,2,50.00,45000.00,9000.00,'https://images.unsplash.com/photo-1497032628192-86f99bcd76bc','active'),
('Suspended Test Event','This event is suspended.','Policy violation example.', DATE_ADD(CURDATE(), INTERVAL 20 DAY),'10:00:00','Hidden Venue','N/A','Central City','NSW','2000',1,1,0.00,0.00,0.00,NULL,'suspended');

INSERT INTO registrations (event_id, full_name, email, phone, num_tickets) VALUES
(1, 'Alice Johnson', 'alice.j@example.com', '+61 400 111 222', 2),
(1, 'Ben Carter', 'ben.carter@example.com', '+61 400 333 444', 1),
(2, 'Clara Lee', 'clara.lee@example.com', '+61 400 555 666', 3),
(3, 'Daniel Wu', 'daniel.wu@example.com', '+61 400 777 888', 1),
(4, 'Ella Brown', 'ella.brown@example.com', '+61 400 999 000', 4),
(5, 'Frank Smith', 'frank.smith@example.com', '+61 400 112 233', 1),
(6, 'Grace Taylor', 'grace.taylor@example.com', '+61 400 445 556', 2),
(7, 'Henry Zhang', 'henry.zhang@example.com', '+61 400 667 778', 1),
(8, 'Isabel Kim', 'isabel.kim@example.com', '+61 400 889 900', 3),
(1, 'Jack White', 'jack.white@example.com', '+61 400 000 111', 1);

-- ==========================
-- ✅ 查看结果
-- ==========================
SELECT * FROM registrations;


