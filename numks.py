#import numpy as np  
#temperatures = np.array([23.4,56,7,45.5,34.3])
#average = np.mean(temperatures)
#print(average)

import numpy as np 
#numpy_array = np.array([1,2,3,4,5])
#print(numpy_array)

#python_list=[1,2,3,4,5]
#print(python_list)

#matrix = np.array([[1,2,3],
               #   [4,5,6]])

#print(matrix)

#ones_array = np.ones((3,3))
#print(ones_array)

#full_array = np.full((2,3),7)
#print(full_array)

#arange = np.arange(1,10,2)
#print(arange)

#identity = np.eye(4)
#
# print(identity)
array_2d = np.array([[1,2,3],
                     [4,5,6]])
print(array_2d.shape)
print(array_2d.size)
print(array_2d.ndim)
print(array_2d.dtype)
#astype method
arr = np.array([2.3,4.5,5.6])
print(arr.dtype)
typeconve = arr.astype(int)
print(typeconve)
print(typeconve.dtype)


#performing operations 
nparray = np.array([10,20,30])
print(nparray+2)
print(nparray**2)
print(nparray-4)
print(nparray/2)
print(nparray%3)

#aggregate function
np1array = np.array([10,20,30,40,50,60])
print(np.sum(np1array))
print(np.mean(np1array))
print(np.min(np1array))
print(np.max(np1array))
print(np.std(np1array))
print(np.var(np1array))

#indexing
np2array = np.array([10,20,30,40,50])
print(np2array[0])
print(np2array[2])

np3array = np.array([10,20,30,40,50,60,70,80])
print(np3array[1:5])
print(np3array[:4])
print(np3array[::2])
print(np3array[::-1])

#fancy indexing
print(np3array[[1,3,4]])

#boolean masking
print(np3array[np3array>20])
print(np3array[np3array%3==0])


arrays = np3array.reshape(2,4)
print(arrays)

#ravel and flatten

np4array = np.array([[23,35,45],
                     [12,65,87]])
#print(np4array.ravel())
#print(np4array)

print(np4array.flatten())
print(np4array)

#advance numpy 
#insert function
#np.insert(array,index,value,axis=none)
# axis 0 for row 1 for column

np5array = np.array([10,20,30,40,50,60,70])
newarray = np.insert(np5array,2,95)
print(newarray)

arr_2d = np.array([[45,60],[65,75]])
print(arr_2d)
newarray1 = np.insert(arr_2d,0,[43,32],axis=1)
print(newarray1)

arr1 = np.array([10,20,30])
new1 = np.append(arr1,[98,76])
print(new1)

#concatenate function
#np.concatenate((array1,array2),axis=0/1)

array1 = np.array([10,20,30])
array2 = np.array([40,50,60])
new_arr = np.concatenate((array1,array2))
print(new_arr)

#delete function'

array3 = np.array([10,20,30,40,50])
print(array3)
newarray2 = np.delete(array3,2)
print(newarray2)

array4 = np.array([[10,20,30],[40,50,60]])
print(array4)
newarray3 = np.delete(array4,0,axis=1)
print(newarray3)
#vstack and hstack
array5=np.array([1,2,3])
array6=np.array([4,5,6])
print(np.vstack((array5,array6)))
print(np.hstack((array5,array6)))

#split,hsplit,vsplit
array7=np.array([[10,20,30],[40,50,60]])
#print(np.split(array7,3))
#print(np.hsplit(array7,2))
print(np.vsplit(array7,2))
array8=np.array([10,20,30,40,50,60,70,80])
print(np.split(array7,2))

#broadcasting and vectorization
#giving dicounts on goods without using loops
prices = np.array([100,200,300])
discount = 10
finalprices = prices-(prices*discount/100)
print(finalprices)
#broadcasting
arr10 = np.array([100,200,300])
result = arr10*3
print(result)
result3 = arr10/5
print(result3)
#vectorization
matrix=np.array([[1,2,3],[4,5,6]])
vector = np.array([1,2,3])
result5 = vector + matrix
print(result5)

#finding missing values using isnan function
arr11 = np.array([1,2,np.nan ,4,5,np.nan ,7,8])
print(np.isnan(arr11))
#np.nan_to_num function
cleaned = np.nan_to_num(arr11,nan=35)
print(cleaned)
#isinf function determining infinity values
#np.inf = infinity
arr12 = np.array([1,2,np.inf,4,5,-np.inf,7,8])
print(np.isinf(arr12))
#using posinf,neginf
cleaned_arr = np.nan_to_num(arr12,posinf=50,neginf=55)
print(cleaned_arr)