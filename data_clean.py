import pandas as pd
import numpy as np 
data = pd.read_csv(r'C:\Users\user\Desktop\projects\Engineering-and-Manufacturing-Sample-Data.csv')
print(data.head())
#finding missing value
print(data.isnull().sum())
df = data['Stock Quantity'].fillna(data['Stock Quantity'].mean())
#data.fillna({'Stock Quantity': data['Stock Quantity'].mean()}, inplace=True)
#data['Stock Quantity'] = data['Stock Quantity'].fillna(data['Stock Quantity'].mean())
print(df)
pf=data['Price (USD)'].fillna(data['Price (USD)'].median())
print(pf)
data['Name'] = pd.to_numeric(data['Name'], errors='coerce')
data['Category'] = pd.to_numeric(data['Category'], errors='coerce')
data['Product ID'] = pd.to_numeric(data['Product ID'], errors='coerce')
data['Manufacturer'] = pd.to_numeric(data['Manufacturer'], errors='coerce')
data.replace([np.inf,-np.inf],np.nan,inplace=True)
data.fillna(data.mean(),inplace=True)
print(data.head())
data.drop_duplicates(inplace=True)
print(data.head())
data['Stock Quantity'] = np.where(data['Stock Quantity']<0,data['Stock Quantity'].mean(),data['Stock Quantity'])
Quantity_mean = data['Stock Quantity'].mean()
Quantity_std = data['Stock Quantity'].std()
lowest23 = Quantity_mean-(Quantity_std*3)
highest = Quantity_mean+(Quantity_std*3)

#removing rows where quantity is too high or too low
data =data[(data['Stock Quantity']>=lowest23)&(data['Stock Quantity']<=highest)]
print(data)
data.to_csv('Engineering-and-Manufacturing-Sample-Data.csv',index=False)
print("Data Cleaning Completed!")