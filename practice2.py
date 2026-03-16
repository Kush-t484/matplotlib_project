# Recursive function
def fibonacci(n):
    # Base cases
    if n == 0:
        return 0
    elif n == 1:
        return 1
    else:
        return fibonacci(n-1) + fibonacci(n-2)


# Driver code
n = int(input("Enter number of terms: "))
print(fibonacci(n))
