<?php
// Headers
include_once '../config/cors.php';

// Database connection
include_once '../config/database.php';
include_once '../models/User.php';

$database = new Database();
$db = $database->getConnection();

$user = new User($db);

// Get posted data
$data = json_decode(file_get_contents("php://input"));

// Validate required fields
if (
    !empty($data->name) &&
    !empty($data->email) &&
    !empty($data->password)
) {
    $user->name = $data->name;
    $user->email = $data->email;
    $user->password = $data->password;

    // Check if email already exists
    if ($user->emailExists()) {
        http_response_code(400);
        echo json_encode(array(
            "success" => false,
            "message" => "Email already exists."
        ));
    } else {
        if ($user->create()) {
            http_response_code(201);
            echo json_encode(array(
                "success" => true,
                "message" => "User registered successfully."
            ));
        } else {
            http_response_code(503);
            echo json_encode(array(
                "success" => false,
                "message" => "Unable to register user."
            ));
        }
    }
} else {
    http_response_code(400);
    echo json_encode(array(
        "success" => false,
        "message" => "Unable to register. Required data is missing."
    ));
}
?>