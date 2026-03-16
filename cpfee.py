import datetime

# Café Menu
menu = {
    "Coffee": 80,
    "Tea": 50,
    "Sandwich": 120,
    "Burger": 150,
    "Pasta": 180,
    "Maggie": 90,
    "Pizza": 250,
    "Cold Drink": 60
}

# Function to display menu
def show_menu():
    print("\n------- Café Menu -------")
    for item, price in menu.items():
        print(f"{item:15} ₹{price}")
    print("-------------------------")

# Take customer order
def take_order():
    order = {}
    show_menu()
    while True:
        item = input("\nEnter item name (or 'done' to finish): ").title()
        if item.lower() == "done":
            break
        elif item in menu:
            quantity = int(input(f"Enter quantity of {item}: "))
            order[item] = order.get(item, 0) + quantity
        else:
            print("❌ Item not found! Please choose from the menu.")
    return order

# Generate bill
def generate_bill(order):
    total = 0
    print("\n========== BILL ==========")
    for item, qty in order.items():
        price = menu[item] * qty
        total += price
        print(f"{item:15} x {qty:<3} = ₹{price}")
    gst = total * 0.05
    grand_total = total + gst
    print("---------------------------")
    print(f"Subtotal: ₹{total}")
    print(f"GST (5%): ₹{gst:.2f}")
    print(f"Total Bill: ₹{grand_total:.2f}")
    print("===========================\n")

    return grand_total

# Save order to file
def save_order(order, total):
    now = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    with open("sales_records.txt", "a") as file:
        file.write(f"\nOrder Time: {now}\n")
        for item, qty in order.items():
            file.write(f"{item} x {qty} = ₹{menu[item]*qty}\n")
        file.write(f"Total Bill: ₹{total:.2f}\n")
        file.write("-" * 30 + "\n")

# Main Program
def main():
    print("☕ Welcome to KKS Café ☕")
    while True:
        print("\n1. Show Menu")
        print("2. Take Order")
        print("3. Exit")
        choice = input("Enter your choice: ")

        if choice == '1':
            show_menu()
        elif choice == '2':
            order = take_order()
            if order:
                total = generate_bill(order)
                save_order(order, total)
                print("✅ Order saved successfully!")
            else:
                print("⚠️ No items ordered.")
        elif choice == '3':
            print("👋 Thank you for visiting KKS Café!")
            break
        else:
            print("❌ Invalid choice! Please try again.")

if __name__ == "__main__":
    main()
