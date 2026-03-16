list = [5,7,8,9,10,11,15,16]
target = int(input("Enter your target: "))
low = 0
high = len(list)-1

while (low <= high):

    mid = (low + high) // 2   # 🔥 you MUST recalculate mid in every loop

    if (list[mid] == target):
        print("found:", mid)
        break

    elif (list[mid] < target):

        while (high > mid):
            if (list[high] == target):
                print("found", high)
                exit()
            else:
                high -= 1
        else:
            while (low <= mid):
                if (list[low] == target):
                    print("found", low)
                    exit()
                else:
                    low += 1
    
