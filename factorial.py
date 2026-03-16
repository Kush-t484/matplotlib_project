n = int(input("Enter your number: "))

def my_function():
    
    c = 1
    for i in range(1, n + 1):
        c *= i
    print(c) 

print(my_function())