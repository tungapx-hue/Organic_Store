-- 1. TẠO DATABASE (NẾU CHƯA CÓ)
IF NOT EXISTS (SELECT * FROM sys.databases WHERE name = 'organic_store')
BEGIN
    CREATE DATABASE organic_store;
END
GO

USE organic_store;
GO

--------------------------------------------------
-- 2. XÓA BẢNG CŨ (THEO THỨ TỰ NGƯỢC)
--------------------------------------------------
IF OBJECT_ID('order_items', 'U') IS NOT NULL DROP TABLE order_items;
IF OBJECT_ID('reviews', 'U') IS NOT NULL DROP TABLE reviews;
IF OBJECT_ID('orders', 'U') IS NOT NULL DROP TABLE orders;
IF OBJECT_ID('products', 'U') IS NOT NULL DROP TABLE products;
IF OBJECT_ID('categories', 'U') IS NOT NULL DROP TABLE categories;
IF OBJECT_ID('users', 'U') IS NOT NULL DROP TABLE users;
IF OBJECT_ID('roles', 'U') IS NOT NULL DROP TABLE roles;
GO

--------------------------------------------------
-- 3. TẠO CẤU TRÚC BẢNG MỚI
--------------------------------------------------

CREATE TABLE roles (
    id INT PRIMARY KEY IDENTITY(1,1),
    name NVARCHAR(50) NOT NULL
);

CREATE TABLE users (
    id INT PRIMARY KEY IDENTITY(1,1),
    role_id INT,
    name NVARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(15),
    address NVARCHAR(MAX),
    created_at DATETIME DEFAULT GETDATE(),
    CONSTRAINT FK_User_Role FOREIGN KEY (role_id) REFERENCES roles(id)
);

CREATE TABLE categories (
    id INT PRIMARY KEY IDENTITY(1,1),
    name NVARCHAR(100) NOT NULL,
    slug VARCHAR(100) UNIQUE,
    description NVARCHAR(MAX)
);

CREATE TABLE products (
    id INT PRIMARY KEY IDENTITY(1,1),
    category_id INT,
    name NVARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE,
    description NVARCHAR(MAX),
    price DECIMAL(10, 2) NOT NULL,
    stock INT DEFAULT 0,
    unit NVARCHAR(50) DEFAULT N'kg',
    status TINYINT DEFAULT 1,
    created_at DATETIME DEFAULT GETDATE(),
    CONSTRAINT FK_Product_Category FOREIGN KEY (category_id) REFERENCES categories(id)
);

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

CREATE TABLE orders (
    id INT PRIMARY KEY IDENTITY(1,1),
    user_id INT,
    total_price DECIMAL(10, 2) NOT NULL,
    status NVARCHAR(50) DEFAULT N'pending',
    shipping_address NVARCHAR(MAX),
    created_at DATETIME DEFAULT GETDATE(),
    CONSTRAINT FK_Order_User FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE order_items (
    id INT PRIMARY KEY IDENTITY(1,1),
    order_id INT,
    product_id INT,
    quantity INT NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    CONSTRAINT FK_Item_Order FOREIGN KEY (order_id) REFERENCES orders(id),
    CONSTRAINT FK_Item_Product FOREIGN KEY (product_id) REFERENCES products(id)
);
GO

--------------------------------------------------
-- 4. CHÈN DỮ LIỆU MẪU (AN TOÀN TUYỆT ĐỐI)
--------------------------------------------------

-- Chèn Roles và lấy ID tự động
DECLARE @AdminRoleID INT, @CustomerRoleID INT;
INSERT INTO roles (name) VALUES ('admin'), ('customer');
SELECT @AdminRoleID = id FROM roles WHERE name = 'admin';
SELECT @CustomerRoleID = id FROM roles WHERE name = 'customer';

-- Chèn User
DECLARE @UserID INT;
INSERT INTO users (role_id, name, email, password, address) 
VALUES (@CustomerRoleID, N'Tùng Phạm', 'tungpham412005@gmail.com', '123456', N'Hà Nội');
SET @UserID = SCOPE_IDENTITY();

-- Chèn Category
DECLARE @CatID INT;
INSERT INTO categories (name, slug) VALUES (N'Rau củ tươi', 'rau-cu-tuoi');
SET @CatID = SCOPE_IDENTITY();

-- Chèn Product
DECLARE @ProdID INT;
INSERT INTO products (category_id, name, price, stock, unit, slug) 
VALUES (@CatID, N'Cà chua bi Organic', 55000, 100, N'hộp', 'ca-chua-bi-01');
SET @ProdID = SCOPE_IDENTITY();

-- Chèn Review
INSERT INTO reviews (user_id, product_id, rating, comment) 
VALUES (@UserID, @ProdID, 5, N'Sản phẩm rất tươi ngon, đúng chuẩn Organic!');
GO

--------------------------------------------------
-- 5. KIỂM TRA KẾT QUẢ
--------------------------------------------------
SELECT u.name AS [Người dùng], r.name AS [Quyền] FROM users u JOIN roles r ON u.role_id = r.id;
SELECT name AS [Sản phẩm], price AS [Giá] FROM products;
SELECT rating AS [Số sao], comment AS [Đánh giá] FROM reviews;