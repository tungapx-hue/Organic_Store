--------------------------------------------------
-- 1. TẠO DATABASE
--------------------------------------------------
IF NOT EXISTS (SELECT * FROM sys.databases WHERE name = 'organic_store')
BEGIN
    CREATE DATABASE organic_store;
END
GO

USE organic_store;
GO

--------------------------------------------------
-- 2. XÓA BẢNG (THEO THỨ TỰ)
--------------------------------------------------
DROP TABLE IF EXISTS cart_items;
DROP TABLE IF EXISTS carts;
DROP TABLE IF EXISTS payments;
DROP TABLE IF EXISTS order_items;
DROP TABLE IF EXISTS orders;
DROP TABLE IF EXISTS reviews;
DROP TABLE IF EXISTS product_images;
DROP TABLE IF EXISTS products;
DROP TABLE IF EXISTS categories;
DROP TABLE IF EXISTS users;
DROP TABLE IF EXISTS roles;
GO

--------------------------------------------------
-- 3. BẢNG PHÂN QUYỀN
--------------------------------------------------
CREATE TABLE roles (
    id INT PRIMARY KEY IDENTITY(1,1),
    name NVARCHAR(50) NOT NULL UNIQUE
);

--------------------------------------------------
-- 4. USERS
--------------------------------------------------
CREATE TABLE users (
    id INT PRIMARY KEY IDENTITY(1,1),
    role_id INT NOT NULL,
    name NVARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(15),
    address NVARCHAR(MAX),
    created_at DATETIME DEFAULT GETDATE(),
    CONSTRAINT FK_User_Role FOREIGN KEY (role_id) REFERENCES roles(id)
);

--------------------------------------------------
-- 5. DANH MỤC
--------------------------------------------------
CREATE TABLE categories (
    id INT PRIMARY KEY IDENTITY(1,1),
    name NVARCHAR(100) NOT NULL,
    slug VARCHAR(100) UNIQUE,
    description NVARCHAR(MAX)
);

--------------------------------------------------
-- 6. SẢN PHẨM
--------------------------------------------------
CREATE TABLE products (
    id INT PRIMARY KEY IDENTITY(1,1),
    category_id INT NOT NULL,
    name NVARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE,
    description NVARCHAR(MAX),
    price DECIMAL(10,2) NOT NULL,
    stock INT DEFAULT 0,
    unit NVARCHAR(50) DEFAULT N'kg',
    expiry_date DATE,
    import_date DATE,
    status TINYINT DEFAULT 1, -- 1: active, 0: hidden
    created_at DATETIME DEFAULT GETDATE(),
    CONSTRAINT FK_Product_Category FOREIGN KEY (category_id) REFERENCES categories(id)
);

--------------------------------------------------
-- 7. ẢNH SẢN PHẨM
--------------------------------------------------
CREATE TABLE product_images (
    id INT PRIMARY KEY IDENTITY(1,1),
    product_id INT,
    image_url NVARCHAR(255),
    CONSTRAINT FK_Image_Product FOREIGN KEY (product_id) REFERENCES products(id)
);

--------------------------------------------------
-- 8. ĐÁNH GIÁ
--------------------------------------------------
CREATE TABLE reviews (
    id INT PRIMARY KEY IDENTITY(1,1),
    user_id INT,
    product_id INT,
    rating TINYINT CHECK (rating BETWEEN 1 AND 5),
    comment NVARCHAR(MAX),
    created_at DATETIME DEFAULT GETDATE(),
    CONSTRAINT FK_Review_User FOREIGN KEY (user_id) REFERENCES users(id),
    CONSTRAINT FK_Review_Product FOREIGN KEY (product_id) REFERENCES products(id)
);

--------------------------------------------------
-- 9. ĐƠN HÀNG
--------------------------------------------------
CREATE TABLE orders (
    id INT PRIMARY KEY IDENTITY(1,1),
    user_id INT,
    total_price DECIMAL(10,2) NOT NULL,
    status TINYINT DEFAULT 0, 
    -- 0: pending, 1: confirmed, 2: shipping, 3: completed, 4: cancelled
    shipping_address NVARCHAR(MAX),
    created_at DATETIME DEFAULT GETDATE(),
    CONSTRAINT FK_Order_User FOREIGN KEY (user_id) REFERENCES users(id)
);

--------------------------------------------------
-- 10. CHI TIẾT ĐƠN HÀNG
--------------------------------------------------
CREATE TABLE order_items (
    id INT PRIMARY KEY IDENTITY(1,1),
    order_id INT,
    product_id INT,
    quantity INT NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    CONSTRAINT FK_Item_Order FOREIGN KEY (order_id) REFERENCES orders(id),
    CONSTRAINT FK_Item_Product FOREIGN KEY (product_id) REFERENCES products(id)
);

--------------------------------------------------
-- 11. THANH TOÁN
--------------------------------------------------
CREATE TABLE payments (
    id INT PRIMARY KEY IDENTITY(1,1),
    order_id INT,
    method NVARCHAR(50), -- COD, Banking
    status TINYINT DEFAULT 0, 
    -- 0: unpaid, 1: paid
    paid_at DATETIME,
    CONSTRAINT FK_Payment_Order FOREIGN KEY (order_id) REFERENCES orders(id)
);

--------------------------------------------------
-- 12. GIỎ HÀNG
--------------------------------------------------
CREATE TABLE carts (
    id INT PRIMARY KEY IDENTITY(1,1),
    user_id INT,
    created_at DATETIME DEFAULT GETDATE(),
    CONSTRAINT FK_Cart_User FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE cart_items (
    id INT PRIMARY KEY IDENTITY(1,1),
    cart_id INT,
    product_id INT,
    quantity INT,
    CONSTRAINT FK_CartItem_Cart FOREIGN KEY (cart_id) REFERENCES carts(id),
    CONSTRAINT FK_CartItem_Product FOREIGN KEY (product_id) REFERENCES products(id)
);

--------------------------------------------------
-- 13. INDEX (TỐI ƯU)
--------------------------------------------------
CREATE INDEX idx_product_category ON products(category_id);
CREATE INDEX idx_order_user ON orders(user_id);
CREATE INDEX idx_review_product ON reviews(product_id);

--------------------------------------------------
-- 14. DỮ LIỆU MẪU
--------------------------------------------------

-- Roles
INSERT INTO roles (name) VALUES ('admin'), ('customer');

-- User
INSERT INTO users (role_id, name, email, password, address)
VALUES (2, N'Tùng Phạm', 'tungpham@gmail.com', '123456', N'Hà Nội');

-- Category
INSERT INTO categories (name, slug)
VALUES (N'Rau củ tươi', 'rau-cu-tuoi');

-- Product
INSERT INTO products (category_id, name, price, stock, unit)
VALUES (1, N'Cà chua bi Organic', 55000, 100, N'hộp');

-- Image
INSERT INTO product_images (product_id, image_url)
VALUES (1, 'cachua.jpg');

-- Cart
INSERT INTO carts (user_id) VALUES (1);

-- Cart item
INSERT INTO cart_items (cart_id, product_id, quantity)
VALUES (1, 1, 2);

-- Order
INSERT INTO orders (user_id, total_price, status, shipping_address)
VALUES (1, 110000, 0, N'Hà Nội');

-- Order item
INSERT INTO order_items (order_id, product_id, quantity, price)
VALUES (1, 1, 2, 55000);

-- Payment
INSERT INTO payments (order_id, method, status)
VALUES (1, N'COD', 0);

-- Review
INSERT INTO reviews (user_id, product_id, rating, comment)
VALUES (1, 1, 5, N'Rất tươi ngon!');

INSERT INTO products (category_id, name, price, stock, unit, slug)
VALUES (1, N'Cà chua bi Organic', 55000, 100, N'hộp', 'ca-chua-bi-organic');