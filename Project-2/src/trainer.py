import pickle
import time
import os
import pandas as pd
from sklearn.tree import DecisionTreeClassifier
from sklearn.neighbors import KNeighborsClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score
from typing import Tuple, Dict, Any
from src.utils import logger

class ModelTrainer:
    """
    A class to train multiple classification models, compare their
    performance, select the best one, and save it to disk.
    """
    
    def __init__(self, random_state: int = 42):
        """
        Initializes the ModelTrainer with the algorithms to be evaluated.
        
        Args:
            random_state (int): Random state for reproducibility.
        """
        self.models = {
            'Decision Tree': DecisionTreeClassifier(random_state=random_state),
            'KNN': KNeighborsClassifier(),
            'Logistic Regression': LogisticRegression(random_state=random_state, max_iter=200)
        }
        self.best_model_name = None
        self.best_model = None
        self.best_accuracy = 0.0
        self.results = {}
        self.training_time = 0.0

    def train_and_evaluate(self, X_train: pd.DataFrame, X_test: pd.DataFrame, 
                           y_train: pd.Series, y_test: pd.Series) -> Dict[str, float]:
        """
        Trains all configured models and evaluates their accuracy on the test set.
        
        Args:
            X_train (pd.DataFrame): Training features.
            X_test (pd.DataFrame): Testing features.
            y_train (pd.Series): Training labels.
            y_test (pd.Series): Testing labels.
            
        Returns:
            Dict[str, float]: A dictionary mapping model names to their accuracy scores.
        """
        logger.info("Starting model training and evaluation...")
        start_time = time.time()
        
        for name, model in self.models.items():
            # Train the model
            model.fit(X_train, y_train)
            
            # Predict on test set
            predictions = model.predict(X_test)
            
            # Calculate accuracy
            accuracy = accuracy_score(y_test, predictions)
            self.results[name] = accuracy
            logger.info(f"Trained {name} - Accuracy: {accuracy:.4f}")
            
            # Keep track of the best model
            if accuracy > self.best_accuracy:
                self.best_accuracy = accuracy
                self.best_model_name = name
                self.best_model = model
                
        self.training_time = time.time() - start_time
        logger.info(f"Training completed in {self.training_time:.2f} seconds.")
        logger.info(f"Best Model Selected: {self.best_model_name} with Accuracy: {self.best_accuracy:.4f}")
        
        return self.results

    def save_model(self, filepath: str = 'models/trained_model.pkl') -> None:
        """
        Saves the best trained model to disk using pickle.
        
        Args:
            filepath (str): The file path where the model should be saved.
        """
        if self.best_model is None:
            logger.error("No best model found. Call train_and_evaluate() first.")
            raise ValueError("Train the models before saving.")
            
        os.makedirs(os.path.dirname(filepath), exist_ok=True)
        
        try:
            with open(filepath, 'wb') as file:
                pickle.dump(self.best_model, file)
            logger.info(f"Best model '{self.best_model_name}' successfully saved to {filepath}")
        except Exception as e:
            logger.error(f"Failed to save the model: {str(e)}")
            raise e

    def get_best_model_info(self) -> Tuple[str, Any, float]:
        """
        Returns information about the best model.
        
        Returns:
            Tuple[str, Any, float]: Model name, model object, and accuracy.
        """
        return self.best_model_name, self.best_model, self.best_accuracy
