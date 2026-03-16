item = input("Enter item name: ")
qty = int(input("Enter quantity: "))
rate = int(input("Enter price: "))

amount = qty * rate
gst = amount * 0.05   # 5% GST
total = amount + gst

print("\n--- Retail Bill ---")
print("Item   :", item)
print("Qty    :", qty)
print("Rate   :", rate)
print("Amount :", amount)
print("GST    :", gst)
print("Total  :", total)
