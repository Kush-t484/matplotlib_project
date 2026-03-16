def recursion(n):
    if n==1:
        return 1
    else:
        return n + recursion(n-1)
        
n = int(input("Enter your number: "))
if n<1:
    print("Invalid")
else:
    print("sum is", recursion(n))