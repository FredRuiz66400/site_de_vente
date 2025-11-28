<?php
// Headers
include_once '../config/cors.php';

// Database connection
include_once '../config/database.php';
include_once '../models/Order.php';

$database = new Database();
$db = $database->getConnection();

$order = new Order($db);

// Get posted data
$data = json_decode(file_get_contents("php://input"));

// Validate required fields
if (
    !empty($data->customer_name) &&
    !empty($data->customer_email) &&
    !empty($data->items) &&
    is_array($data->items) &&
    count($data->items) > 0
) {
    $order->user_id = !empty($data->user_id) ? $data->user_id : null;
    $order->customer_name = $data->customer_name;
    $order->customer_email = $data->customer_email;
    $order->customer_phone = !empty($data->customer_phone) ? $data->customer_phone : '';
    $order->total = $data->total;
    $order->status = 'pending';

    // Prepare items array
    $items = array();
    foreach ($data->items as $item) {
        if (!empty($item->product_id) && !empty($item->quantity) && !empty($item->price)) {
            $items[] = array(
                'product_id' => $item->product_id,
                'quantity' => $item->quantity,
                'price' => $item->price
            );
        }
    }

    $order->items = $items;

    if ($order->create()) {
        http_response_code(201);
        echo json_encode(array(
            "success" => true,
            "message" => "Order created successfully.",
            "order_id" => $order->id
        ));
    } else {
        http_response_code(503);
        echo json_encode(array(
            "success" => false,
            "message" => "Unable to create order. Please check product availability."
        ));
    }
} else {
    http_response_code(400);
    echo json_encode(array(
        "success" => false,
        "message" => "Unable to create order. Required data is missing or invalid."
    ));
}
?>