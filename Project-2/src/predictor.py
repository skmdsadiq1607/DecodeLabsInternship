import pickle
import numpy as np
import pandas as pd
from typing import Tuple, Optional
from src.utils import logger

class Predictor:
    """
    A class to load a trained model and make predictions on new data.
    """
    
    def __init__(self, model_path: str = 'models/trained_model.pkl', label_encoder=None):
        """
        Initializes the Predictor by loading the model.
        
        Args:
            model_path (str): Path to the saved model file.
            label_encoder (LabelEncoder): Optional fitted label encoder to decode predictions.
        """
        self.model_path = model_path
        self.label_encoder = label_encoder
        self.model = self.load_model()

    def load_model(self) -> any:
        """
        Loads the trained model from disk.
        
        Returns:
            The loaded machine learning model.
        """
        try:
            with open(self.model_path, 'rb') as file:
                model = pickle.load(file)
            logger.info(f"Model successfully loaded from {self.model_path}")
            return model
        except FileNotFoundError:
            logger.error(f"Model file not found at {self.model_path}")
            raise
        except Exception as e:
            logger.error(f"Error loading model: {str(e)}")
            raise

    def predict_single(self, features: list) -> Tuple[str, float]:
        """
        Makes a prediction for a single sample.
        
        Args:
            features (list): List of numerical features [sepal_length, sepal_width, petal_length, petal_width].
            
        Returns:
            Tuple[str, float]: The predicted class and the confidence score.
        """
        if self.model is None:
            raise ValueError("Model is not loaded.")
            
        # Convert to numpy array and reshape for single prediction
        features_array = np.array(features).reshape(1, -1)
        
        try:
            # Predict
            prediction = self.model.predict(features_array)[0]
            
            # Decode if label encoder is provided
            if self.label_encoder:
                prediction_class = self.label_encoder.inverse_transform([prediction])[0]
            else:
                prediction_class = str(prediction)
                
            # Get confidence/probability if the model supports it
            confidence = 1.0
            if hasattr(self.model, "predict_proba"):
                probabilities = self.model.predict_proba(features_array)[0]
                confidence = max(probabilities)
                
            return prediction_class, confidence
        except Exception as e:
            logger.error(f"Prediction failed: {str(e)}")
            raise e

    def interactive_prediction(self) -> None:
        """
        Runs an interactive CLI loop allowing the user to input features
        and receive predictions.
        """
        print("\n" + "="*50)
        print("PREDICTION ENGINE")
        print("="*50)
        print("Enter feature values to predict the Iris species.")
        print("Type 'q' to quit.")
        
        while True:
            try:
                print("-" * 30)
                sl = input("Sepal Length (cm): ")
                if sl.lower() == 'q': break
                
                sw = input("Sepal Width (cm): ")
                if sw.lower() == 'q': break
                
                pl = input("Petal Length (cm): ")
                if pl.lower() == 'q': break
                
                pw = input("Petal Width (cm): ")
                if pw.lower() == 'q': break
                
                features = [float(sl), float(sw), float(pl), float(pw)]
                
                prediction, confidence = self.predict_single(features)
                
                print(f"\n[Predicted Class]: {prediction}")
                print(f"[Confidence Score]: {confidence:.2f}")
                
            except ValueError:
                print("Invalid input. Please enter numerical values.")
            except Exception as e:
                print(f"Prediction error: {str(e)}")
                
        print("Exiting Prediction Engine.")
