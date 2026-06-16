import pandas as pd
from sklearn.datasets import load_iris
import os

os.makedirs('data', exist_ok=True)
os.makedirs('src', exist_ok=True)
os.makedirs('models', exist_ok=True)
os.makedirs('outputs', exist_ok=True)

iris = load_iris()
df = pd.DataFrame(data=iris.data, columns=['sepal_length', 'sepal_width', 'petal_length', 'petal_width'])
df['species'] = [iris.target_names[i] for i in iris.target]
df.to_csv('data/iris.csv', index=False)
print("Saved iris dataset to data/iris.csv")
