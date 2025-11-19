CREATE DATABASE IF NOT EXISTS volatus_aerospace;
USE volatus_aerospace;

-- Newsletter subscribers table
CREATE TABLE IF NOT EXISTS newsletter_subscribers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    agree_to_contact BOOLEAN DEFAULT FALSE,
    subscribed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Business divisions table
CREATE TABLE IF NOT EXISTS business_divisions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    website_url VARCHAR(255),
    logo_url VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Contact information table
CREATE TABLE IF NOT EXISTS contact_info (
    id INT AUTO_INCREMENT PRIMARY KEY,
    phone VARCHAR(50),
    email VARCHAR(255),
    address TEXT,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Insert sample data for business divisions
INSERT INTO business_divisions (name, description, website_url) VALUES
('Volatus Unmanned Services', 'Professional unmanned aerial services and solutions', '#'),
('Volatus Drones Canada', 'Canadian drone sales and services', '#'),
('Volatus Drones', 'Comprehensive drone solutions', '#'),
('Volatus Aerospatial', 'Aerospace innovation and technology', '#'),
('Drone Delivery Canada', 'Revolutionary drone delivery services', '#'),
('Canadian Air National', 'National aviation services', '#'),
('Synergy Aviation', 'Aviation partnership solutions', '#'),
('iRed', 'Innovative technology solutions', '#'),
('UAVHUB', 'UAV community and resources', '#'),
('The Drone Mentor', 'Drone education and training', '#'),
('Drones in Ed', 'Educational drone programs', '#');

-- Insert contact information
INSERT INTO contact_info (phone, email, address) VALUES
('855-670-2618', 'info@volatusaerospace.com', 'Canada Headquarters');