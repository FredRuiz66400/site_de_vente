<?php
// Headers
include_once '../config/cors.php';

// Database connection
include_once '../config/database.php';
include_once '../models/Product.php';

$database = new Database();
$db = $database->getConnection();

$product = new Product($db);

// Get request parameters
$id = isset($_GET['id']) ? $_GET['id'] : null;
$category = isset($_GET['category']) ? $_GET['category'] : null;

try {
    if ($id) {
        // Get single product
        $product->id = $id;

        if ($product->readOne()) {
            $product_arr = array(
                "success" => true,
                "data" => array(
                    "id" => $product->id,
                    "name" => $product->name,
                    "price" => floatval($product->price),
                    "category" => $product->category,
                    "description" => $product->description,
                    "image" => $product->image,
                    "stock" => intval($product->stock),
                    "created_at" => $product->created_at
                )
            );

            http_response_code(200);
            echo json_encode($product_arr);
        } else {
            http_response_code(404);
            echo json_encode(array(
                "success" => false,
                "message" => "Product not found."
            ));
        }
    } else if ($category) {
        // Get products by category
        $stmt = $product->readByCategory($category);
        $num = $stmt->rowCount();

        if ($num > 0) {
            $products_arr = array();

            while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
                extract($row);

                $product_item = array(
                    "id" => intval($id),
                    "name" => $name,
                    "price" => floatval($price),
                    "category" => $category,
                    "description" => $description,
                    "image" => $image,
                    "stock" => intval($stock),
                    "created_at" => $created_at
                );

                array_push($products_arr, $product_item);
            }

            http_response_code(200);
            echo json_encode(array(
                "success" => true,
                "count" => $num,
                "data" => $products_arr
            ));
        } else {
            http_response_code(200);
            echo json_encode(array(
                "success" => true,
                "count" => 0,
                "data" => array()
            ));
        }
    } else {
        // Get all products
        $stmt = $product->read();
        $num = $stmt->rowCount();

        if ($num > 0) {
            $products_arr = array();

            while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
                extract($row);

                $product_item = array(
                    "id" => intval($id),
                    "name" => $name,
                    "price" => floatval($price),
                    "category" => $category,
                    "description" => $description,
                    "image" => $image,
                    "stock" => intval($stock),
                    "created_at" => $created_at
                );

                array_push($products_arr, $product_item);
            }

            http_response_code(200);
            echo json_encode(array(
                "success" => true,
                "count" => $num,
                "data" => $products_arr
            ));
        } else {
            http_response_code(200);
            echo json_encode(array(
                "success" => true,
                "count" => 0,
                "data" => array()
            ));
        }
    }
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(array(
        "success" => false,
        "message" => "Internal server error: " . $e->getMessage()
    ));
}
?>