class Cafe:
    def __init__(self):
        self.menu = {}
        self.orders = {}

    def add_item(self, item, price):
        self.menu[item] = price

    def remove_item(self, item):
        if item in self.menu:
            del self.menu[item]
        else:
            print("Item not found in menu.")

    def display_menu(self):
        print("Menu:")
        for item, price in self.menu.items():
            print(f"{item}: ${price}")

    def take_order(self, order_id, item, quantity):
        if item in self.menu:
            self.orders[order_id] = {"item": item, "quantity": quantity, "price": self.menu[item] * quantity}
        else:
            print("Item not found in menu.")

    def display_orders(self):
        print("Orders:")
        for order_id, order in self.orders.items():
            print(f"Order ID: {order_id}")
            print(f"Item: {order['item']}")
            print(f"Quantity: {order['quantity']}")
            print(f"Price: ${order['price']}")
            print("------------------------")

    def calculate_total(self, order_id):
        if order_id in self.orders:
            return self.orders[order_id]["price"]
        else:
            print("Order not found.")

cafe = Cafe()

while True:
    print("1. Add item to menu")
    print("2. Remove item from menu")
    print("3. Display menu")
    print("4. Take order")
    print("5. Display orders")
    print("6. Calculate total")
    print("7. Exit")

    choice = input("Enter your choice: ")

    if choice == "1":
        item = input("Enter item name: ")
        price = float(input("Enter item price: "))
        cafe.add_item(item, price)
    elif choice == "2":
        item = input("Enter item name: ")
        cafe.remove_item(item)
    elif choice == "3":
        cafe.display_menu()
    elif choice == "4":
        order_id = input("Enter order ID: ")
        item = input("Enter item name: ")
        quantity = int(input("Enter quantity: "))
        cafe.take_order(order_id, item, quantity)
    elif choice == "5":
        cafe.display_orders()
    elif choice == "6":
        order_id = input("Enter order ID: ")
        print(f"Total: ${cafe.calculate_total(order_id)}")
    elif choice == "7":
        break
    else:
        print("Invalid choice. Please try again.")
