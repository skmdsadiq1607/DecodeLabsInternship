import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import os
from sklearn.metrics import accuracy_score, classification_report, confusion_matrix, ConfusionMatrixDisplay
from typing import Dict, Any, List
from src.utils import logger

class ModelEvaluator:
    """
    A class to generate evaluation reports and visualizations for the trained models.
    """
    
    def __init__(self, output_dir: str = 'outputs'):
        """
        Initializes the ModelEvaluator.
        
        Args:
            output_dir (str): Directory to save outputs (reports and plots).
        """
        self.output_dir = output_dir
        os.makedirs(self.output_dir, exist_ok=True)

    def generate_reports(self, best_model: Any, best_model_name: str, 
                         X_test: pd.DataFrame, y_test: pd.Series, class_names: List[str]) -> None:
        """
        Generates accuracy score, classification report, and confusion matrix,
        saving them to text files and plotting the confusion matrix.
        
        Args:
            best_model (Any): The trained best model.
            best_model_name (str): Name of the best model.
            X_test (pd.DataFrame): Testing features.
            y_test (pd.Series): Testing labels.
            class_names (List[str]): List of class names for reporting.
        """
        logger.info(f"Generating evaluation reports for {best_model_name}...")
        
        predictions = best_model.predict(X_test)
        
        # 1. Accuracy Score
        accuracy = accuracy_score(y_test, predictions)
        acc_report_path = os.path.join(self.output_dir, 'accuracy_report.txt')
        with open(acc_report_path, 'w') as f:
            f.write(f"Model: {best_model_name}\n")
            f.write(f"Accuracy Score: {accuracy:.4f}\n")
        logger.info(f"Accuracy report saved to {acc_report_path}")
        
        # 2. Classification Report
        cls_report = classification_report(y_test, predictions, target_names=class_names)
        cls_report_path = os.path.join(self.output_dir, 'classification_report.txt')
        with open(cls_report_path, 'w') as f:
            f.write(f"Classification Report for {best_model_name}\n")
            f.write("="*50 + "\n")
            f.write(cls_report)
        logger.info(f"Classification report saved to {cls_report_path}")
        
        # 3. Confusion Matrix Plot
        cm = confusion_matrix(y_test, predictions)
        disp = ConfusionMatrixDisplay(confusion_matrix=cm, display_labels=class_names)
        
        plt.figure(figsize=(8, 6))
        disp.plot(cmap='Blues', values_format='d')
        plt.title(f'Confusion Matrix: {best_model_name}')
        cm_plot_path = os.path.join(self.output_dir, 'confusion_matrix.png')
        plt.savefig(cm_plot_path, bbox_inches='tight')
        plt.close('all')
        logger.info(f"Confusion matrix plot saved to {cm_plot_path}")

    def plot_accuracy_comparison(self, results: Dict[str, float]) -> None:
        """
        Generates a bar chart comparing the accuracy of all trained models.
        
        Args:
            results (Dict[str, float]): Dictionary mapping model names to accuracy scores.
        """
        logger.info("Generating accuracy comparison chart...")
        
        models = list(results.keys())
        accuracies = list(results.values())
        
        plt.figure(figsize=(10, 6))
        bars = plt.bar(models, accuracies, color=['skyblue', 'lightgreen', 'salmon'])
        
        plt.title('Model Accuracy Comparison', fontsize=14)
        plt.xlabel('Algorithm', fontsize=12)
        plt.ylabel('Accuracy Score', fontsize=12)
        plt.ylim(0, 1.1)  # Set y-axis up to 1.1 for text labels
        
        # Add text labels on top of bars
        for bar in bars:
            yval = bar.get_height()
            plt.text(bar.get_x() + bar.get_width()/2, yval + 0.02, f'{yval:.4f}', ha='center', va='bottom', fontsize=11)
            
        comparison_plot_path = os.path.join(self.output_dir, 'accuracy_comparison.png')
        plt.savefig(comparison_plot_path, bbox_inches='tight')
        plt.close('all')
        logger.info(f"Accuracy comparison chart saved to {comparison_plot_path}")
