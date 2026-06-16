import sys
import argparse
from src.data_loader import DataLoader
from src.preprocessor import Preprocessor
from src.trainer import ModelTrainer
from src.evaluator import ModelEvaluator
from src.predictor import Predictor
from src.utils import logger

def display_session_statistics(total_records: int, train_records: int, test_records: int, 
                               best_model_name: str, best_accuracy: float):
    """Displays advanced session statistics."""
    print("\n" + "="*50)
    print("SESSION STATISTICS")
    print("="*50)
    print(f"Dataset Size:     {total_records} records")
    print(f"Training Records: {train_records} records")
    print(f"Testing Records:  {test_records} records")
    print(f"Best Model:       {best_model_name}")
    print(f"Accuracy:         {best_accuracy:.4f}")
    print("="*50 + "\n")

def display_model_comparison(results: dict):
    """Displays a model comparison table."""
    print("\n" + "="*40)
    print("MODEL COMPARISON TABLE")
    print("="*40)
    print(f"{'Algorithm':<25} | {'Accuracy':<10}")
    print("-" * 40)
    for model, acc in sorted(results.items(), key=lambda x: x[1], reverse=True):
        print(f"{model:<25} | {acc:.4f}")
    print("="*40 + "\n")

def main():
    parser = argparse.ArgumentParser(description="AI Classification Project")
    parser.add_argument('--interactive', action='store_true', help='Run interactive prediction engine at the end')
    args = parser.parse_args()

    logger.info("Application started.")
    
    try:
        # Phase 1: Data Loading
        data_loader = DataLoader('data/iris.csv')
        df = data_loader.load_dataset()
        total_records = len(df)
        
        # Phase 2 & 3: Preprocessing and Splitting
        preprocessor = Preprocessor(df, target_column='species')
        preprocessor.preprocess_data()
        X_train, X_test, y_train, y_test = preprocessor.split_data(test_size=0.2, random_state=42)
        
        # Phase 4 & 7: Model Training and Saving
        trainer = ModelTrainer(random_state=42)
        results = trainer.train_and_evaluate(X_train, X_test, y_train, y_test)
        
        # Display Advanced Feature: Model Comparison Table
        display_model_comparison(results)
        
        # Save the best model
        trainer.save_model('models/trained_model.pkl')
        
        best_name, best_model, best_accuracy = trainer.get_best_model_info()
        
        # Phase 5 & 6: Model Evaluation and Visualization
        evaluator = ModelEvaluator(output_dir='outputs')
        
        # Ensure class names are strings for classification report and plot
        class_names = [str(cls) for cls in preprocessor.label_encoder.classes_] if preprocessor.y.name == 'species' else []
        if not class_names:
             class_names = [str(cls) for cls in sorted(y_test.unique())]

        evaluator.generate_reports(best_model, best_name, X_test, y_test, class_names)
        evaluator.plot_accuracy_comparison(results)
        
        # Advanced Feature: Session Statistics
        display_session_statistics(
            total_records=total_records,
            train_records=len(X_train),
            test_records=len(X_test),
            best_model_name=best_name,
            best_accuracy=best_accuracy
        )
        
        # Phase 8: Prediction Engine
        predictor = Predictor(model_path='models/trained_model.pkl', label_encoder=preprocessor.label_encoder)
        
        if args.interactive:
            predictor.interactive_prediction()
        else:
            logger.info("Skipping interactive prediction mode. Use --interactive flag to enable.")
            # Do a sample test prediction
            sample_features = [5.1, 3.5, 1.4, 0.2]
            pred_class, conf = predictor.predict_single(sample_features)
            logger.info(f"Sample prediction for features {sample_features}: Class={pred_class}, Confidence={conf:.2f}")

    except Exception as e:
        logger.critical(f"Application terminated due to error: {str(e)}")
        sys.exit(1)
        
    logger.info("Application finished successfully.")

if __name__ == "__main__":
    main()
