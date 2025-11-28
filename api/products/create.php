<?php
// Headers
include_once '../config/cors.php';

// Database connection
include_once '../config/database.php';
include_once '../models/Product.php';

$database = new Database();
$db = $database->getConnection();

$product = new Product($db);

// Get posted data
$data = json_decode(file_get_contents("php://input"));

// Validate required fields
if (
    !empty($data->name) &&
    !empty($data->price) &&
    !empty($data->category) &&
    !empty($data->description)
) {
    $product->name = $data->name;
    $product->price = $data->price;
    $product->category = $data->category;
    $product->description = $data->description;
    $product->image = !empty($data->image) ? $data->image : '';
    $product->stock = !empty($data->stock) ? $data->stock : 0;

    if ($product->create()) {
        http_response_code(201);
        echo json_encode(array(
            "success" => true,
            "message" => "Product created successfully.",
            "id" => $db->lastInsertId()
        ));
    } else {
        http_response_code(503);
        echo json_encode(array(
            "success" => false,
            "message" => "Unable to create product."
        ));
    }
} else {
    http_response_code(400);
    echo json_encode(array(
        "success" => false,
        "message" => "Unable to create product. Required data is missing."
    ));
}
?>