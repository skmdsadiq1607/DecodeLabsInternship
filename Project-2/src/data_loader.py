import pandas as pd
from typing import Tuple
import os
from src.utils import logger

class DataLoader:
    """
    A class to handle loading and initial exploration of the dataset.
    """
    
    def __init__(self, file_path: str):
        """
        Initializes the DataLoader with the path to the dataset.
        
        Args:
            file_path (str): The path to the CSV dataset.
        """
        self.file_path = file_path
        self.df = None

    def load_dataset(self) -> pd.DataFrame:
        """
        Loads the dataset from the CSV file.
        
        Returns:
            pd.DataFrame: The loaded dataset.
            
        Raises:
            FileNotFoundError: If the specified file_path does not exist.
        """
        if not os.path.exists(self.file_path):
            logger.error(f"Dataset file not found: {self.file_path}")
            raise FileNotFoundError(f"The file {self.file_path} was not found.")
            
        try:
            self.df = pd.read_csv(self.file_path)
            logger.info(f"Successfully loaded dataset from {self.file_path}")
            self.display_summary()
            return self.df
        except Exception as e:
            logger.error(f"Error loading dataset: {str(e)}")
            raise e

    def display_summary(self) -> None:
        """
        Displays summary information about the dataset including shape,
        first 5 rows, column names, and a statistical summary.
        """
        if self.df is None:
            logger.warning("Dataset not loaded yet. Call load_dataset() first.")
            return

        print("="*50)
        print("DATASET OVERVIEW")
        print("="*50)
        
        print(f"\n[Shape]: {self.df.shape}")
        
        print("\n[Columns]:")
        print(self.df.columns.tolist())
        
        print("\n[First 5 Rows]:")
        print(self.df.head())
        
        print("\n[Statistical Summary]:")
        print(self.df.describe(include='all'))
        
        print("="*50)
