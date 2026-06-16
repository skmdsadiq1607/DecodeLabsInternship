# Data Classification Using Artificial Intelligence

## 1. Project Overview
This project is an end-to-end, production-quality supervised machine learning system built for DecodeLabs Internship Project 2. It demonstrates the complete lifecycle of an AI classification task, from data loading and preprocessing to model training, evaluation, and an interactive prediction engine. The codebase is designed with clean architecture, strict Object-Oriented Programming (OOP) principles, type hints, and robust exception handling.

## 2. Problem Statement
The objective is to classify Iris flowers into their correct species (`Setosa`, `Versicolor`, or `Virginica`) based on four features: Sepal Length, Sepal Width, Petal Length, and Petal Width. The system automatically trains multiple classification algorithms, evaluates them, selects the best-performing model, and provides a prediction interface for new samples.

## 3. Dataset Information
The project uses the standard **Iris Dataset**, a widely recognized dataset for machine learning pattern recognition.
- **Features (4):** Sepal Length, Sepal Width, Petal Length, Petal Width (measured in cm).
- **Target Classes (3):** `Setosa`, `Versicolor`, `Virginica`.
- **Total Samples:** 150 instances.

## 4. Folder Structure
```text
ai-classification-project/
├── data/
│   └── iris.csv                 # Raw dataset
├── src/
│   ├── data_loader.py           # Phase 1: Data ingestion and exploration
│   ├── preprocessor.py          # Phase 2 & 3: Data cleaning, encoding, splitting
│   ├── trainer.py               # Phase 4 & 7: Model training, comparison, and saving
│   ├── evaluator.py             # Phase 5 & 6: Report generation and visualization
│   ├── predictor.py             # Phase 8: Prediction engine
│   └── utils.py                 # Shared utilities and logging setup
├── models/
│   └── trained_model.pkl        # Serialized best-performing model
├── outputs/
│   ├── confusion_matrix.png     # Visualized confusion matrix
│   ├── accuracy_comparison.png  # Bar chart comparing algorithm accuracies
│   ├── accuracy_report.txt      # Text report of final accuracy score
│   └── classification_report.txt# Detailed precision/recall/f1-score report
├── main.py                      # Orchestrator script
├── requirements.txt             # Python dependencies
├── README.md                    # Project documentation
├── logs.txt                     # Execution logs and history
└── .gitignore                   # Version control ignore list
```

## 5. Installation
Ensure you have Python 3.12+ installed.
1. Clone the repository or navigate to the project directory.
2. Install the required dependencies:
   ```bash
   pip install -r requirements.txt
   ```

## 6. Execution Steps
To run the entire pipeline (Loading -> Training -> Evaluation -> Saving):
```bash
python main.py
```
To run the pipeline and launch the **Interactive Prediction Engine** at the end:
```bash
python main.py --interactive
```

## 7. Model Training Process
The system trains and compares three different algorithms to find the optimal solution:
1. **Decision Tree Classifier**
2. **K-Nearest Neighbors (KNN)**
3. **Logistic Regression**

The data is split into an 80% training set and a 20% testing set using stratification to ensure balanced class distributions. The model with the highest test accuracy is automatically selected and serialized via `pickle`.

## 8. Evaluation Metrics
The selected model is evaluated using:
- **Accuracy Score**: The overall ratio of correctly predicted samples.
- **Classification Report**: A detailed breakdown of Precision, Recall, and F1-Score for each class.
- **Confusion Matrix**: A visual matrix showing True Positives vs. False Positives across classes.

## 9. Results
Outputs from the execution (including the accuracy report and confusion matrix) are saved in the `outputs/` directory. Session statistics, including the best model and dataset size, are displayed in the terminal at runtime, and historical logs are captured in `logs.txt`.

## 10. Future Improvements
- **Hyperparameter Tuning:** Introduce `GridSearchCV` or `RandomizedSearchCV` to automatically fine-tune model parameters.
- **Web Interface:** Wrap the prediction engine in a REST API (using FastAPI or Flask) or a frontend dashboard (using Streamlit).
- **Cross-Validation:** Implement K-Fold cross-validation for more robust performance estimation.

## 11. Screenshots Section
*(After running the application, place your screenshots here)*
- **Terminal Output / Session Statistics:**
- **Confusion Matrix (`outputs/confusion_matrix.png`):**
- **Accuracy Comparison (`outputs/accuracy_comparison.png`):**
