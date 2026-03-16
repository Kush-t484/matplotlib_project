#def greet(name):
#    print("Hello", name)
    
#greet("kushal")
#greet("nehuuuuuuuuuuuuu!")#

#import math
#print(math.sqrt(34567))
#code start
import matplotlib.pyplot as plt 
import seaborn as sns
import numpy as np 
import pandas as pd
df = pd.read_csv(r"C:\Users\user\Desktop\projects\games.csv")
print(df.head()) 

x = [0,1,2]
y = [0,5,9]
#plt.plot(x,y)
#print(plt.show())
#univariate analysis
#categorical column
#print(df['Title'].unique())
csk = df['genre'].value_counts()
#bys seeing the value counts we can understand the demand
#plotting barchart
x_bar = csk.index
y_bar = csk.values
plt.bar(x_bar,y_bar)
plt.show()
print(df.columns)

plt.figure(figsize=(16,8))
plt.bar(x_bar,y_bar,color='green')
plt.xlabel("quantity",fontsize=8)
plt.ylabel("quality",fontsize=12)
plt.title("Analysis by kushal",fontsize=10)
plt.xticks(rotation=90,fontsize=10)

sns.countplot(x='genre', data=df, order=df['genre'].value_counts().index, color='orange')
plt.show()

sales_data = df[['na_sales','jp_sales','pal_sales','other_sales']]
print(sales_data)
region_sales = sales_data.T.sum(axis='columns')
print(region_sales)
plt.pie(region_sales,labels=region_sales.index,startangle=90,explode=(0.2,0,0,0),autopct='%1.1f%%')
plt.title('Region sales data analysis')
plt.show()
#describe function is used for stastics of data
print(df.describe())
#drawing histogram in matplotlib
plt.hist(df['na_sales'])
plt.show()