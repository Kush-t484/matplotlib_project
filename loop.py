import pandas as pd
import numpy as np

data = {"name":["rahul","piyush","rahul"],
        "marks":[10,23,45]}
print(data)
g = pd.DataFrame(data)
print(g)
print(g.dropna(axis=1))
print(g.drop_duplicates(subset=['name']))
print(g.shape)
print(g.info())