export const mySqlSchema = `-- KAPUGILO FAMILY HUB
-- Production-Ready MySQL Database Schema
-- Optimized for Shared Hosting / cPanel (PHP 7.4 to 8.3)

CREATE DATABASE IF NOT EXISTS kapugilo_family_hub DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE kapugilo_family_hub;

-- 1. USERS TABLE (Family Member Accounts)
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    phone_number VARCHAR(20) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    birthday DATE NOT NULL,
    gender ENUM('Male', 'Female', 'Other') NOT NULL,
    position VARCHAR(50) NOT NULL COMMENT 'e.g., Grandfather, Spouse, First Daughter',
    avatar_url VARCHAR(255) DEFAULT 'default_avatar.png',
    bio TEXT,
    role ENUM('Admin', 'Member') DEFAULT 'Member',
    parent_id INT DEFAULT NULL,
    spouse_id INT DEFAULT NULL,
    generation TINYINT DEFAULT 2 COMMENT '1: Grandparents, 2: Parents, 3: Grandchildren',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (parent_id) REFERENCES users(id) ON DELETE SET NULL,
    INDEX idx_phone (phone_number)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 2. ALBUMS & GALLERY TABLES
CREATE TABLE IF NOT EXISTS albums (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(100) NOT NULL,
    description TEXT,
    category ENUM('Weddings', 'Birthdays', 'Meetings', 'Graduations', 'Condolences', 'General') DEFAULT 'General',
    cover_url VARCHAR(255) DEFAULT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS gallery (
    id INT AUTO_INCREMENT PRIMARY KEY,
    album_id INT NOT NULL,
    title VARCHAR(150),
    file_url VARCHAR(255) NOT NULL,
    file_type ENUM('photo', 'video') DEFAULT 'photo',
    uploaded_by INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (album_id) REFERENCES albums(id) ON DELETE CASCADE,
    FOREIGN KEY (uploaded_by) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 3. POSTS SYSTEM (Family updates line)
CREATE TABLE IF NOT EXISTS posts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    author_id INT NOT NULL,
    content TEXT NOT NULL,
    image_url VARCHAR(255) DEFAULT NULL,
    category ENUM('announcement', 'update', 'memory', 'milestone') DEFAULT 'update',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (author_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 4. LIKES TABLE (Ensuring uniqueness per user-post connection)
CREATE TABLE IF NOT EXISTS likes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    post_id INT NOT NULL,
    user_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY unique_user_post (post_id, user_id),
    FOREIGN KEY (post_id) REFERENCES posts(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 5. COMMENTS SYSTEM
CREATE TABLE IF NOT EXISTS comments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    post_id INT NOT NULL,
    author_id INT NOT NULL,
    content TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (post_id) REFERENCES posts(id) ON DELETE CASCADE,
    FOREIGN KEY (author_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 6. REALTIME CHAT SYSTEM (Direct and Group Messages)
CREATE TABLE IF NOT EXISTS messages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    sender_id INT NOT NULL,
    receiver_id_or_group VARCHAR(20) NOT NULL DEFAULT 'group' COMMENT 'group OR user ID',
    content TEXT NOT NULL,
    media_url VARCHAR(255) DEFAULT NULL,
    media_type ENUM('photo', 'video') DEFAULT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (sender_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_chat_conn (sender_id, receiver_id_or_group)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 7. EVENTS & CALENDAR SYSTEM
CREATE TABLE IF NOT EXISTS events (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    type ENUM('Birthday', 'Wedding', 'Meeting', 'Graduation', 'Condolence', 'Announcements') NOT NULL,
    description TEXT,
    event_date DATE NOT NULL,
    event_time TIME DEFAULT NULL,
    location VARCHAR(200),
    creator_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (creator_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 8. RELATIONSHIPS / CONNECTION MAP (Family Tree Representation)
CREATE TABLE IF NOT EXISTS family_tree (
    id INT AUTO_INCREMENT PRIMARY KEY,
    member_id INT NOT NULL,
    relation_type ENUM('parent-child', 'spouse', 'sibling') NOT NULL,
    relative_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY unique_rel (member_id, relative_id, relation_type),
    FOREIGN KEY (member_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (relative_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 9. NOTIFICATION LOGS
CREATE TABLE IF NOT EXISTS notifications (
    id INT AUTO_INCREMENT PRIMARY KEY,
    type ENUM('Message', 'Post', 'Comment', 'Birthday', 'Event', 'Announcement') NOT NULL,
    title VARCHAR(150) NOT NULL,
    message TEXT NOT NULL,
    is_read TINYINT(1) DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- DUMMY SEED DATA FOR DB PREVIEW
INSERT INTO users (id, full_name, phone_number, password_hash, birthday, gender, position, role, generation, bio) VALUES
(1, 'Stephen Kapugilo', '+255711000001', '$2y$10$Ushg3B8A88y8gUshg3B8A88y8gUshg3B8A88y8gUshg3B8A88y8g1', '1954-04-12', 'Male', 'Patriarch', 'Admin', 1, 'Family patriarch. Former educator and village elder.'),
(2, 'Sarah Kapugilo', '+255711000002', '$2y$10$Ushg3B8A88y8gUshg3B8A88y8gUshg3B8A88y8gUshg3B8A88y8g2', '1958-09-24', 'Female', 'Matriarch', 'Member', 1, 'Excellent chef, sweet grandma.'),
(3, 'David Kapugilo', '+255712111222', '$2y$10$Ushg3B8A88y8gUshg3B8A88y8gUshg3B8A88y8gUshg3B8A88y8g3', '1980-11-15', 'Male', 'First Son', 'Admin', 2, 'Software Engineer.');

UPDATE users SET spouse_id = 2 WHERE id = 1;
UPDATE users SET spouse_id = 1 WHERE id = 2;
INSERT INTO family_tree (member_id, relative_id, relation_type) VALUES
(1, 2, 'spouse'),
(2, 1, 'spouse'),
(1, 3, 'parent-child');
`;

export const phpDatabaseConfig = `<?php
/**
 * KAPUGILO FAMILY HUB - Shared Hosting DB Connector
 * file: db.php
 * Place in root/config/db.php on your cPanel
 */

define('DB_HOST', 'localhost');
define('DB_NAME', 'kapugilo_family_hub');
define('DB_USER', 'your_cpanel_database_username');
define('DB_PASS', 'your_secure_database_password');

try {
    $pdo = new PDO(
        "mysql:host=" . DB_HOST . ";dbname=" . DB_NAME . ";charset=utf8mb4",
        DB_USER,
        DB_PASS,
        [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES => false,
        ]
    );
} catch (PDOException $e) {
    // Hide exact credential logs in production, return simple json response
    header('Content-Type: application/json', true, 500);
    echo json_encode([
        "success" => false, 
        "message" => "Database connection error. Setup your variables in db.php."
    ]);
    exit;
}
`;

export const phpLoginScript = `<?php
/**
 * KAPUGILO FAMILY HUB - API Login Script
 * file: api/login.php
 */

header('Content-Type: application/json');
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type");

require_once '../config/db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(["success" => false, "message" => "Only POST requests accepted"]);
    exit;
}

$data = json_decode(file_get_contents("php://input"), true);

if (!isset($data['phone_number']) || !isset($data['password'])) {
    http_response_code(400);
    echo json_encode(["success" => false, "message" => "Phone number and password required!"]);
    exit;
}

$phone = trim($data['phone_number']);
$password = $data['password'];

try {
    $stmt = $pdo->prepare("SELECT * FROM users WHERE phone_number = ?");
    $stmt->execute([$phone]);
    $user = $stmt->fetch();

    if ($user && password_verify($password, $user['password_hash'])) {
        // Start secure php web session or allocate JWT
        session_start();
        $_SESSION['user_id'] = $user['id'];
        $_SESSION['user_name'] = $user['full_name'];
        $_SESSION['user_role'] = $user['role'];

        // Don\\'t return raw hash to client
        unset($user['password_hash']);

        echo json_encode([
            "success" => true,
            "message" => "Login successful",
            "user" => $user
        ]);
    } else {
        http_response_code(401);
        echo json_encode(["success" => false, "message" => "Invalid phone number or password."]);
    }
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(["success" => false, "message" => "Internal database handler glitch."]);
}
`;

export const phpRegisterScript = `<?php
/**
 * KAPUGILO FAMILY HUB - API Member Registration Script
 * file: api/register.php
 */

header('Content-Type: application/json');
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST");

require_once '../config/db.php';

$data = json_decode(file_get_contents("php://input"), true);

if (
    empty($data['full_name']) || 
    empty($data['phone_number']) || 
    empty($data['password']) || 
    empty($data['birthday']) || 
    empty($data['gender']) ||
    empty($data['position'])
) {
    http_response_code(400);
    echo json_encode(["success" => false, "message" => "All mandatory registration fields are required."]);
    exit;
}

$fullName = htmlspecialchars(strip_tags($data['full_name']));
$phone = trim($data['phone_number']);
$passwordHash = password_hash($data['password'], PASSWORD_DEFAULT);
$birthday = $data['birthday'];
$gender = $data['gender'];
$position = htmlspecialchars(strip_tags($data['position']));
$bio = isset($data['bio']) ? htmlspecialchars(strip_tags($data['bio'])) : '';
$parent_id = !empty($data['parent_id']) ? intval($data['parent_id']) : null;
$generation = !empty($data['generation']) ? intval($data['generation']) : 2;

try {
    // Check if phone number already exists
    $check = $pdo->prepare("SELECT id FROM users WHERE phone_number = ?");
    $check->execute([$phone]);
    if ($check->fetch()) {
        http_response_code(409);
        echo json_encode(["success" => false, "message" => "A family member with this phone number already exists!"]);
        exit;
    }

    $sql = "INSERT INTO users (full_name, phone_number, password_hash, birthday, gender, position, bio, parent_id, generation, role) 
            VALUES (:name, :phone, :pass, :bday, :gender, :pos, :bio, :parent, :gen, 'Member')";

    $stmt = $pdo->prepare($sql);
    $stmt->execute([
        ':name' => $fullName,
        ':phone' => $phone,
        ':pass' => $passwordHash,
        ':bday' => $birthday,
        ':gender' => $gender,
        ':pos' => $position,
        ':bio' => $bio,
        ':parent' => $parent_id,
        ':gen' => $generation
    ]);

    $newId = $pdo->lastInsertId();

    echo json_encode([
        "success" => true,
        "message" => "Registration successful! Welcome to Kapugilo Family Hub.",
        "member_id" => $newId
    ]);

} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(["success" => false, "message" => "Database failure: " . $e->getMessage()]);
}
`;

export const deploymentInstructions = `### KAPUGILO FAMILY HUB Deployment Steps (cPanel & Shared Hosting)

Follow these simple guidelines to port the system to your Live Apache/cPanel server:

1. **Setup Database**:
   - Access **cPanel** and click **MySQL Database Wizard**.
   - Create a database called \`kapugilo_family_hub\`.
   - Create a database user, assign a password, and grant **ALL PRIVILEGES**.
   - Head over to **phpMyAdmin**, click your database, hit **Import**, and upload the generated \`schema.sql\` file.

2. **Backend PHP API configuration**:
   - Create an API structure on your server: \`/config/\` and \`/api/\`.
   - Create a file \`config/db.php\` and paste the DB connection script. Swap the database name, username, and password with your actual values.
   - Deploy backend router files e.g. \`api/login.php\`, \`api/register.php\`, \`api/posts.php\`, and \`api/chat.php\`.

3. **Frontend Integration**:
   - The React build generated by running \`npm run build\` will export static assets (index, assets/css/js) into the \`dist/\` directory.
   - Upload the content of the \`dist/\` directory directly inside the \`public_html\` of your domain.
   - For a combined PHP configuration, you can convert the index pages to \`index.php\` or handle requests via a basic \`.htaccess\` file.
`;
