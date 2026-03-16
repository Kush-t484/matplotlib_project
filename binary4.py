list = [5,7,8,9,12,14]
low = 0
high = len(list)-1
target = int(input("Enter your target: "))
while low<=high:
    mid=(low+high)//2
    
    if list[mid]==target:
        print("found",mid)
        break
    
    elif list[mid]<target:
        low = mid +1
        
    else:
        high=mid-1