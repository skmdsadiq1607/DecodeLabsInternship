import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder
from typing import Tuple, Dict, Any
from src.utils import logger

class Preprocessor:
    """
    A class to handle data preprocessing including missing values,
    feature separation, label encoding, and train-test splitting.
    """
    
    def __init__(self, df: pd.DataFrame, target_column: str = 'species'):
        """
        Initializes the Preprocessor.
        
        Args:
            df (pd.DataFrame): The dataset to preprocess.
            target_column (str): The name of the target/label column.
        """
        self.df = df.copy()
        self.target_column = target_column
        self.label_encoder = LabelEncoder()
        self.X = None
        self.y = None

    def preprocess_data(self) -> Tuple[pd.DataFrame, pd.Series]:
        """
        Executes the preprocessing steps: checking/handling missing values,
        separating features and labels, and encoding labels.
        
        Returns:
            Tuple[pd.DataFrame, pd.Series]: Processed features (X) and labels (y).
        """
        logger.info("Starting data preprocessing...")
        
        # 1. Check missing values
        missing_values = self.df.isnull().sum()
        if missing_values.sum() > 0:
            logger.warning(f"Found missing values:\n{missing_values[missing_values > 0]}")
            # Handle missing values (impute with median for numeric, mode for categorical)
            # For simplicity on Iris, we just dropna if any exist
            self.df.dropna(inplace=True)
            logger.info("Dropped rows with missing values.")
        else:
            logger.info("No missing values found.")

        # 2. Separate features and labels
        if self.target_column not in self.df.columns:
            logger.error(f"Target column '{self.target_column}' not found in dataset.")
            raise ValueError(f"Target column '{self.target_column}' not found.")
            
        self.X = self.df.drop(columns=[self.target_column])
        y_raw = self.df[self.target_column]
        
        # 3. Encode labels
        self.y = pd.Series(self.label_encoder.fit_transform(y_raw), name=self.target_column)
        classes = self.label_encoder.classes_
        logger.info(f"Encoded labels. Classes: {dict(enumerate(classes))}")
        
        logger.info("Data preprocessing completed successfully.")
        return self.X, self.y

    def split_data(self, test_size: float = 0.2, random_state: int = 42) -> Tuple[pd.DataFrame, pd.DataFrame, pd.Series, pd.Series]:
        """
        Splits the dataset into training and testing datasets.
        
        Args:
            test_size (float): The proportion of the dataset to include in the test split.
            random_state (int): Controls the shuffling applied to the data before applying the split.
            
        Returns:
            Tuple[pd.DataFrame, pd.DataFrame, pd.Series, pd.Series]: X_train, X_test, y_train, y_test
        """
        if self.X is None or self.y is None:
            logger.error("Features and labels not separated yet. Call preprocess_data() first.")
            raise ValueError("Call preprocess_data() before splitting.")
            
        X_train, X_test, y_train, y_test = train_test_split(
            self.X, self.y, test_size=test_size, random_state=random_state, stratify=self.y
        )
        
        logger.info("Data successfully split into training and testing sets.")
        print(f"[Training Samples]: {X_train.shape[0]}")
        print(f"[Testing Samples]: {X_test.shape[0]}")
        
        return X_train, X_test, y_train, y_test
