<?php
class Order
{
    private $conn;
    private $table_name = "orders";
    private $items_table = "order_items";

    public $id;
    public $user_id;
    public $customer_name;
    public $customer_email;
    public $customer_phone;
    public $total;
    public $status;
    public $created_at;
    public $items = array();

    public function __construct($db)
    {
        $this->conn = $db;
    }

    // Create order
    public function create()
    {
        try {
            // Start transaction
            $this->conn->beginTransaction();

            // Insert order
            $query = "INSERT INTO " . $this->table_name . " 
                      SET user_id=:user_id, customer_name=:customer_name, 
                          customer_email=:customer_email, customer_phone=:customer_phone,
                          total=:total, status=:status";

            $stmt = $this->conn->prepare($query);

            // Sanitize
            $this->customer_name = htmlspecialchars(strip_tags($this->customer_name));
            $this->customer_email = htmlspecialchars(strip_tags($this->customer_email));
            $this->customer_phone = htmlspecialchars(strip_tags($this->customer_phone));
            $this->total = htmlspecialchars(strip_tags($this->total));
            $this->status = htmlspecialchars(strip_tags($this->status));

            // Bind values
            $stmt->bindParam(":user_id", $this->user_id);
            $stmt->bindParam(":customer_name", $this->customer_name);
            $stmt->bindParam(":customer_email", $this->customer_email);
            $stmt->bindParam(":customer_phone", $this->customer_phone);
            $stmt->bindParam(":total", $this->total);
            $stmt->bindParam(":status", $this->status);

            if (!$stmt->execute()) {
                $this->conn->rollBack();
                return false;
            }

            // Get the order ID
            $this->id = $this->conn->lastInsertId();

            // Insert order items
            $query = "INSERT INTO " . $this->items_table . " 
                      SET order_id=:order_id, product_id=:product_id, 
                          quantity=:quantity, price=:price";

            $stmt = $this->conn->prepare($query);

            foreach ($this->items as $item) {
                $stmt->bindParam(":order_id", $this->id);
                $stmt->bindParam(":product_id", $item['product_id']);
                $stmt->bindParam(":quantity", $item['quantity']);
                $stmt->bindParam(":price", $item['price']);

                if (!$stmt->execute()) {
                    $this->conn->rollBack();
                    return false;
                }

                // Update product stock
                include_once '../models/Product.php';
                $product = new Product($this->conn);
                $product->id = $item['product_id'];

                if (!$product->updateStock($item['quantity'])) {
                    $this->conn->rollBack();
                    return false;
                }
            }

            // Commit transaction
            $this->conn->commit();
            return true;

        } catch (Exception $e) {
            $this->conn->rollBack();
            return false;
        }
    }

    // Read orders by user
    public function readByUser()
    {
        $query = "SELECT * FROM " . $this->table_name . " 
                  WHERE user_id = ? ORDER BY created_at DESC";

        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(1, $this->user_id);
        $stmt->execute();

        return $stmt;
    }

    // Read single order
    public function readOne()
    {
        $query = "SELECT * FROM " . $this->table_name . " WHERE id = ? LIMIT 1";

        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(1, $this->id);
        $stmt->execute();

        $row = $stmt->fetch(PDO::FETCH_ASSOC);

        if ($row) {
            $this->user_id = $row['user_id'];
            $this->customer_name = $row['customer_name'];
            $this->customer_email = $row['customer_email'];
            $this->customer_phone = $row['customer_phone'];
            $this->total = $row['total'];
            $this->status = $row['status'];
            $this->created_at = $row['created_at'];

            // Get order items
            $this->items = $this->getOrderItems();

            return true;
        }

        return false;
    }

    // Get order items
    private function getOrderItems()
    {
        $query = "SELECT oi.*, p.name, p.image 
                  FROM " . $this->items_table . " oi
                  LEFT JOIN products p ON oi.product_id = p.id
                  WHERE oi.order_id = ?";

        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(1, $this->id);
        $stmt->execute();

        $items = array();
        while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
            $items[] = $row;
        }

        return $items;
    }

    // Update order status
    public function updateStatus()
    {
        $query = "UPDATE " . $this->table_name . " 
                  SET status=:status WHERE id=:id";

        $stmt = $this->conn->prepare($query);

        $this->status = htmlspecialchars(strip_tags($this->status));
        $this->id = htmlspecialchars(strip_tags($this->id));

        $stmt->bindParam(":status", $this->status);
        $stmt->bindParam(":id", $this->id);

        if ($stmt->execute()) {
            return true;
        }

        return false;
    }
}
?>