package services

import (
	"encoding/json"
	"fmt"
	"gocommerce/internal/models"
	"gocommerce/internal/repositories"
	"github.com/google/uuid"
	"github.com/shopspring/decimal"
)

type OrderService struct {
	repo           *repositories.OrderRepository
	productService *ProductService
}

func NewOrderService() *OrderService {
	return &OrderService{
		repo:           repositories.NewOrderRepository(),
		productService: NewProductService(),
	}
}

type CreateOrderRequest struct {
	UserID          uuid.UUID                `json:"user_id"`
	Items           []CreateOrderItemRequest `json:"items"`
	ShippingAddress Address                  `json:"shipping_address"`
	BillingAddress  *Address                 `json:"billing_address,omitempty"`
	PaymentMethod   *string                  `json:"payment_method,omitempty"`
	Notes           *string                  `json:"notes,omitempty"`
}

type CreateOrderItemRequest struct {
	ProductID uuid.UUID `json:"product_id"`
	Quantity  int       `json:"quantity"`
}

type Address struct {
	Street   string `json:"street"`
	City     string `json:"city"`
	State    string `json:"state"`
	ZipCode  string `json:"zip_code"`
	Country  string `json:"country"`
}

func (s *OrderService) CreateOrder(req *CreateOrderRequest) (*models.Order, []models.OrderItem, error) {
	// Validate items and calculate total
	var totalAmount decimal.Decimal
	var orderItems []models.OrderItem

	for _, item := range req.Items {
		// Get product
		product, err := s.productService.GetProduct(item.ProductID)
		if err != nil {
			return nil, nil, fmt.Errorf("product not found: %v", err)
		}

		// Check if product is active
		if !product.IsActive {
			return nil, nil, fmt.Errorf("product is not active: %s", product.Name)
		}

		// Check if enough quantity
		if product.Quantity < item.Quantity {
			return nil, nil, fmt.Errorf("not enough quantity for product: %s", product.Name)
		}

		// Calculate item total
		itemTotal := product.Price.Mul(decimal.NewFromInt(int64(item.Quantity)))
		totalAmount = totalAmount.Add(itemTotal)

		// Create order item
		orderItem := models.OrderItem{
			ProductID: item.ProductID,
			Quantity:  item.Quantity,
			Price:     product.Price,
			Total:     itemTotal,
		}

		orderItems = append(orderItems, orderItem)
	}

	// Generate order number
	orderNumber, err := s.repo.GenerateOrderNumber()
	if err != nil {
		return nil, nil, fmt.Errorf("failed to generate order number: %v", err)
	}

	// Convert addresses to JSON
	shippingAddressJSON, err := json.Marshal(req.ShippingAddress)
	if err != nil {
		return nil, nil, fmt.Errorf("failed to marshal shipping address: %v", err)
	}

	var billingAddressJSON []byte
	if req.BillingAddress != nil {
		billingAddressJSON, err = json.Marshal(req.BillingAddress)
		if err != nil {
			return nil, nil, fmt.Errorf("failed to marshal billing address: %v", err)
		}
	} else {
		billingAddressJSON = shippingAddressJSON
	}

	// Create order
	order := &models.Order{
		UserID:          &req.UserID,
		OrderNumber:     orderNumber,
		Status:          "pending",
		TotalAmount:     totalAmount,
		ShippingAddress: shippingAddressJSON,
		BillingAddress:  billingAddressJSON,
		PaymentMethod:   req.PaymentMethod,
		PaymentStatus:   "pending",
		Notes:           req.Notes,
	}

	// Save order
	if err := s.repo.Create(order); err != nil {
		return nil, nil, fmt.Errorf("failed to create order: %v", err)
	}

	// Save order items
	for i := range orderItems {
		orderItems[i].OrderID = order.ID
		if err := s.repo.CreateOrderItem(&orderItems[i]); err != nil {
			return nil, nil, fmt.Errorf("failed to create order item: %v", err)
		}

		// Update product quantity
		product, _ := s.productService.GetProduct(orderItems[i].ProductID)
		product.Quantity -= orderItems[i].Quantity
		s.productService.UpdateProduct(product)
	}

	return order, orderItems, nil
}

func (s *OrderService) GetOrders() ([]models.Order, error) {
	return s.repo.GetAll()
}

func (s *OrderService) GetOrder(id uuid.UUID) (*models.Order, []models.OrderItem, error) {
	return s.repo.GetOrderWithItems(id)
}

func (s *OrderService) GetOrdersByUserID(userID uuid.UUID) ([]models.Order, error) {
	return s.repo.GetByUserID(userID)
}

func (s *OrderService) UpdateOrderStatus(orderID uuid.UUID, status string) error {
	// Validate status
	validStatuses := []string{"pending", "processing", "shipped", "delivered", "cancelled"}
	isValid := false
	for _, s := range validStatuses {
		if status == s {
			isValid = true
			break
		}
	}

	if !isValid {
		return fmt.Errorf("invalid order status: %s", status)
	}

	return s.repo.UpdateOrderStatus(orderID, status)
}

func (s *OrderService) UpdatePaymentStatus(orderID uuid.UUID, paymentStatus string) error {
	// Validate payment status
	validStatuses := []string{"pending", "paid", "failed", "refunded"}
	isValid := false
	for _, s := range validStatuses {
		if paymentStatus == s {
			isValid = true
			break
		}
	}

	if !isValid {
		return fmt.Errorf("invalid payment status: %s", paymentStatus)
	}

	return s.repo.UpdatePaymentStatus(orderID, paymentStatus)
}

func (s *OrderService) CancelOrder(orderID uuid.UUID) error {
	// Get order with items
	order, items, err := s.repo.GetOrderWithItems(orderID)
	if err != nil {
		return err
	}

	// Check if order can be cancelled
	if order.Status == "shipped" || order.Status == "delivered" {
		return fmt.Errorf("order cannot be cancelled in current status: %s", order.Status)
	}

	// Update order status
	if err := s.repo.UpdateOrderStatus(orderID, "cancelled"); err != nil {
		return err
	}

	// Restore product quantities
	for _, item := range items {
		product, err := s.productService.GetProduct(item.ProductID)
		if err != nil {
			continue
		}

		product.Quantity += item.Quantity
		s.productService.UpdateProduct(product)
	}

	return nil
}
