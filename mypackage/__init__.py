arr = [64, 25, 12]

for i in range(len(arr)):     # outer loop (position)
    min_idx = i
    for j in range(i+1, len(arr)): # inner loop (finding minimum)
        if arr[j] < arr[min_idx]:
            min_idx = j
    arr[i], arr[min_idx] = arr[min_idx], arr[i]

print(arr)
