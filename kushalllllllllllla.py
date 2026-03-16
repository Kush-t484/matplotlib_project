#import pandas as pd
import numpy as np

data = {"name":["rahul","piyush","shyam"],
        "marks":[10,23,45]}
print(data)
g = pd.DataFrame(data)
print(g)

g.to_csv('kushal.csv')
g.to_csv('kushalnoindex.csv', index=False)

newdf = pd.DataFrame(np.random.rand(334,5),index=np.arange(334))
print(newdf)
type(newdf)
print(newdf.describe())
print(newdf.head())
newdf[0][0] = "kushal"
print(newdf.head())
print(newdf.dtypes)
print(newdf.index)
print(newdf.to_numpy())
newdf2 = newdf.copy()
newdf2[1] [1] = 'kush'
print(newdf2.head())
print(newdf.loc[(newdf[4]<0)])
print(newdf.drop([1,2], axis=1))
print(newdf.reset_index(drop=True))
#print(newdf[2].isnull())
