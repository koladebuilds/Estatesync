$-- =========================================================
-- ESTATESYNC ENTERPRISE DATABASE SCHEMA
-- Fully Normalized (3NF-Oriented)
-- MySQL Compatible
-- =========================================================

CREATE DATABASE IF NOT EXISTS estatesync;
USE estatesync;

-- =========================================================
-- ROLES
-- =========================================================

CREATE TABLE roles (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) UNIQUE NOT NULL,
    description VARCHAR(255) NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =========================================================
-- USERS
-- =========================================================

CREATE TABLE users (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,

    role_id BIGINT UNSIGNED NOT NULL,

    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,

    email VARCHAR(150) UNIQUE NOT NULL,
    phone VARCHAR(20) UNIQUE NULL,

    password VARCHAR(255) NOT NULL,

    profile_photo VARCHAR(255) NULL,

    email_verified_at TIMESTAMP NULL,
    remember_token VARCHAR(100) NULL,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_users_role
        FOREIGN KEY (role_id)
        REFERENCES roles(id)
);

-- =========================================================
-- ESTATES
-- =========================================================

CREATE TABLE estates (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,

    name VARCHAR(150) NOT NULL,
    address TEXT NOT NULL,

    city VARCHAR(100),
    state VARCHAR(100),
    country VARCHAR(100) DEFAULT 'Nigeria',

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP
);

-- =========================================================
-- BLOCKS
-- =========================================================

CREATE TABLE blocks (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,

    estate_id BIGINT UNSIGNED NOT NULL,

    name VARCHAR(100) NOT NULL,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_blocks_estate
        FOREIGN KEY (estate_id)
        REFERENCES estates(id)
        ON DELETE CASCADE
);

-- =========================================================
-- PROPERTY TYPES
-- =========================================================

CREATE TABLE property_types (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,

    name VARCHAR(50) UNIQUE NOT NULL,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =========================================================
-- PROPERTY STATUS
-- =========================================================

CREATE TABLE property_statuses (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,

    name VARCHAR(50) UNIQUE NOT NULL,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =========================================================
-- PROPERTIES
-- =========================================================

CREATE TABLE properties (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,

    estate_id BIGINT UNSIGNED NOT NULL,
    block_id BIGINT UNSIGNED NULL,

    property_type_id BIGINT UNSIGNED NOT NULL,
    property_status_id BIGINT UNSIGNED NOT NULL,

    property_code VARCHAR(50) UNIQUE NOT NULL,

    title VARCHAR(150) NOT NULL,

    bedrooms INT DEFAULT 0,
    bathrooms INT DEFAULT 0,

    floor_number INT NULL,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_properties_estate
        FOREIGN KEY (estate_id)
        REFERENCES estates(id),

    CONSTRAINT fk_properties_block
        FOREIGN KEY (block_id)
        REFERENCES blocks(id),

    CONSTRAINT fk_properties_type
        FOREIGN KEY (property_type_id)
        REFERENCES property_types(id),

    CONSTRAINT fk_properties_status
        FOREIGN KEY (property_status_id)
        REFERENCES property_statuses(id)
);

-- =========================================================
-- TENANCY STATUS
-- =========================================================

CREATE TABLE tenancy_statuses (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,

    name VARCHAR(50) UNIQUE NOT NULL,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =========================================================
-- TENANCIES
-- =========================================================

CREATE TABLE tenancies (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,

    user_id BIGINT UNSIGNED NOT NULL,
    property_id BIGINT UNSIGNED NOT NULL,

    tenancy_status_id BIGINT UNSIGNED NOT NULL,

    move_in_date DATE NOT NULL,
    move_out_date DATE NULL,

    rent_amount DECIMAL(12,2) NOT NULL,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_tenancies_user
        FOREIGN KEY (user_id)
        REFERENCES users(id),

    CONSTRAINT fk_tenancies_property
        FOREIGN KEY (property_id)
        REFERENCES properties(id),

    CONSTRAINT fk_tenancies_status
        FOREIGN KEY (tenancy_status_id)
        REFERENCES tenancy_statuses(id)
);

-- =========================================================
-- MAINTENANCE STATUS
-- =========================================================

CREATE TABLE maintenance_statuses (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,

    name VARCHAR(50) UNIQUE NOT NULL,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =========================================================
-- MAINTENANCE PRIORITIES
-- =========================================================

CREATE TABLE maintenance_priorities (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,

    name VARCHAR(50) UNIQUE NOT NULL,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =========================================================
-- MAINTENANCE REQUESTS
-- =========================================================

CREATE TABLE maintenance_requests (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,

    tenancy_id BIGINT UNSIGNED NOT NULL,

    maintenance_status_id BIGINT UNSIGNED NOT NULL,
    maintenance_priority_id BIGINT UNSIGNED NOT NULL,

    assigned_to BIGINT UNSIGNED NULL,

    title VARCHAR(150) NOT NULL,
    description TEXT NOT NULL,

    image_path VARCHAR(255) NULL,

    resolved_at TIMESTAMP NULL,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_maintenance_tenancy
        FOREIGN KEY (tenancy_id)
        REFERENCES tenancies(id),

    CONSTRAINT fk_maintenance_status
        FOREIGN KEY (maintenance_status_id)
        REFERENCES maintenance_statuses(id),

    CONSTRAINT fk_maintenance_priority
        FOREIGN KEY (maintenance_priority_id)
        REFERENCES maintenance_priorities(id),

    CONSTRAINT fk_maintenance_assigned
        FOREIGN KEY (assigned_to)
        REFERENCES users(id)
);

-- =========================================================
-- INVOICE TYPES
-- =========================================================

CREATE TABLE invoice_types (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,

    name VARCHAR(100) UNIQUE NOT NULL,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =========================================================
-- INVOICE STATUS
-- =========================================================

CREATE TABLE invoice_statuses (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,

    name VARCHAR(50) UNIQUE NOT NULL,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =========================================================
-- INVOICES
-- =========================================================

CREATE TABLE invoices (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,

    tenancy_id BIGINT UNSIGNED NOT NULL,

    invoice_type_id BIGINT UNSIGNED NOT NULL,
    invoice_status_id BIGINT UNSIGNED NOT NULL,

    invoice_number VARCHAR(100) UNIQUE NOT NULL,

    amount DECIMAL(12,2) NOT NULL,

    due_date DATE NOT NULL,
    paid_at TIMESTAMP NULL,

    notes TEXT NULL,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_invoices_tenancy
        FOREIGN KEY (tenancy_id)
        REFERENCES tenancies(id),

    CONSTRAINT fk_invoices_type
        FOREIGN KEY (invoice_type_id)
        REFERENCES invoice_types(id),

    CONSTRAINT fk_invoices_status
        FOREIGN KEY (invoice_status_id)
        REFERENCES invoice_statuses(id)
);

-- =========================================================
-- PAYMENT STATUS
-- =========================================================

CREATE TABLE payment_statuses (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,

    name VARCHAR(50) UNIQUE NOT NULL,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =========================================================
-- PAYMENT METHODS
-- =========================================================

CREATE TABLE payment_methods (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,

    name VARCHAR(50) UNIQUE NOT NULL,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =========================================================
-- PAYMENTS
-- =========================================================

CREATE TABLE payments (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,

    invoice_id BIGINT UNSIGNED NOT NULL,

    payment_status_id BIGINT UNSIGNED NOT NULL,
    payment_method_id BIGINT UNSIGNED NOT NULL,

    payment_reference VARCHAR(150) UNIQUE NOT NULL,

    amount DECIMAL(12,2) NOT NULL,

    gateway_response TEXT NULL,

    paid_at TIMESTAMP NULL,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_payments_invoice
        FOREIGN KEY (invoice_id)
        REFERENCES invoices(id),

    CONSTRAINT fk_payments_status
        FOREIGN KEY (payment_status_id)
        REFERENCES payment_statuses(id),

    CONSTRAINT fk_payments_method
        FOREIGN KEY (payment_method_id)
        REFERENCES payment_methods(id)
);

-- =========================================================
-- GATE PASS STATUS
-- =========================================================

CREATE TABLE gate_pass_statuses (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,

    name VARCHAR(50) UNIQUE NOT NULL,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =========================================================
-- GATE PASSES
-- =========================================================

CREATE TABLE gate_passes (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,

    tenancy_id BIGINT UNSIGNED NOT NULL,

    gate_pass_status_id BIGINT UNSIGNED NOT NULL,

    verified_by BIGINT UNSIGNED NULL,

    visitor_name VARCHAR(150) NOT NULL,
    visitor_phone VARCHAR(20) NULL,

    access_code VARCHAR(20) UNIQUE NOT NULL,

    vehicle_plate VARCHAR(50) NULL,

    expected_arrival DATETIME NOT NULL,
    expires_at DATETIME NOT NULL,

    verified_at TIMESTAMP NULL,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_gatepasses_tenancy
        FOREIGN KEY (tenancy_id)
        REFERENCES tenancies(id),

    CONSTRAINT fk_gatepasses_status
        FOREIGN KEY (gate_pass_status_id)
        REFERENCES gate_pass_statuses(id),

    CONSTRAINT fk_gatepasses_verified
        FOREIGN KEY (verified_by)
        REFERENCES users(id)
);

-- =========================================================
-- NOTIFICATION TYPES
-- =========================================================

CREATE TABLE notification_types (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,

    name VARCHAR(50) UNIQUE NOT NULL,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =========================================================
-- NOTIFICATIONS
-- =========================================================

CREATE TABLE notifications (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,

    user_id BIGINT UNSIGNED NOT NULL,
    notification_type_id BIGINT UNSIGNED NOT NULL,

    title VARCHAR(150) NOT NULL,
    message TEXT NOT NULL,

    is_read BOOLEAN DEFAULT FALSE,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_notifications_user
        FOREIGN KEY (user_id)
        REFERENCES users(id),

    CONSTRAINT fk_notifications_type
        FOREIGN KEY (notification_type_id)
        REFERENCES notification_types(id)
);

-- =========================================================
-- ACTIVITY LOGS
-- =========================================================

CREATE TABLE activity_logs (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,

    user_id BIGINT UNSIGNED NULL,

    action VARCHAR(255) NOT NULL,
    description TEXT NULL,

    ip_address VARCHAR(45) NULL,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_activity_user
        FOREIGN KEY (user_id)
        REFERENCES users(id)
);

-- =========================================================
-- INDEXES
-- =========================================================

CREATE INDEX idx_users_role
ON users(role_id);

CREATE INDEX idx_properties_status
ON properties(property_status_id);

CREATE INDEX idx_tenancies_status
ON tenancies(tenancy_status_id);

CREATE INDEX idx_maintenance_status
ON maintenance_requests(maintenance_status_id);

CREATE INDEX idx_invoice_status
ON invoices(invoice_status_id);

CREATE INDEX idx_payment_status
ON payments(payment_status_id);

CREATE INDEX idx_gatepass_status
ON gate_passes(gate_pass_status_id);

-- =========================================================
-- SEED LOOKUP VALUES
-- =========================================================

-- ROLES
INSERT INTO roles(name) VALUES
('admin'),
('manager'),
('tenant'),
('security');

-- PROPERTY TYPES
INSERT INTO property_types(name) VALUES
('flat'),
('duplex'),
('bungalow'),
('shop'),
('office');

-- PROPERTY STATUS
INSERT INTO property_statuses(name) VALUES
('vacant'),
('occupied'),
('maintenance');

-- TENANCY STATUS
INSERT INTO tenancy_statuses(name) VALUES
('active'),
('inactive'),
('terminated');

-- MAINTENANCE STATUS
INSERT INTO maintenance_statuses(name) VALUES
('pending'),
('in_progress'),
('resolved'),
('cancelled');

-- MAINTENANCE PRIORITIES
INSERT INTO maintenance_priorities(name) VALUES
('low'),
('medium'),
('high'),
('urgent');

-- INVOICE TYPES
INSERT INTO invoice_types(name) VALUES
('estate_dues'),
('water'),
('security'),
('waste'),
('rent'),
('other');

-- INVOICE STATUS
INSERT INTO invoice_statuses(name) VALUES
('unpaid'),
('paid'),
('overdue'),
('cancelled');

-- PAYMENT STATUS
INSERT INTO payment_statuses(name) VALUES
('pending'),
('successful'),
('failed');

-- PAYMENT METHODS
INSERT INTO payment_methods(name) VALUES
('paystack'),
('bank_transfer'),
('cash');

-- GATE PASS STATUS
INSERT INTO gate_pass_statuses(name) VALUES
('pending'),
('used'),
('expired'),
('cancelled');

-- NOTIFICATION TYPES
INSERT INTO notification_types(name) VALUES
('maintenance'),
('invoice'),
('payment'),
('gate_pass'),
('general');