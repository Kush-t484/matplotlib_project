import pandas as pd
import numpy as np
data = pd.read_csv(r"C:\Users\user\Downloads\6. India Census 2011.csv")
print(data.head())
print(data)
#hiding indexs of the data frame
#print(data.style.hide_index())
#setting caption
print(data.style.set_caption('India census 2011 dataset'))
#checking records of lucknow and jaipur
check = data[data['District_name'].isin(['Lucknow','Jaipur'])]
print(check)
#finding state wise population of youths in diffrent regions in ascending order
print(data.groupby('State_name').Age_Group_0_29.sum().sort_values())
print(data.head(2))
print(data.columns)
#show total no of population religion wise in diffrent states
print(data.groupby('State_name')[ ['Hindus', 'Muslims', 'Christians', 'Sikhs', 'Buddhists', 'Jains']].sum().sort_values(by='Muslims'))

#male workers in maharashtra
print(data[data.State_name=='MAHARASHTRA']['Male_Workers'].sum())
#set a column as index of dataset
print(data.set_index('District_code'))
#adding prefix and suffix
print(data.add_suffix('one'))
