import logging
import os
from datetime import datetime

def setup_logger(log_file: str = "logs.txt") -> logging.Logger:
    """
    Sets up and returns a configured logger.
    
    Args:
        log_file (str): The path to the log file.
        
    Returns:
        logging.Logger: Configured logger instance.
    """
    logger = logging.getLogger("AI_Classification_Project")
    logger.setLevel(logging.INFO)
    
    if not logger.handlers:
        # File handler
        fh = logging.FileHandler(log_file)
        fh.setLevel(logging.INFO)
        
        # Console handler
        ch = logging.StreamHandler()
        ch.setLevel(logging.INFO)
        
        # Formatter
        formatter = logging.Formatter('%(asctime)s - %(levelname)s - %(message)s')
        fh.setFormatter(formatter)
        ch.setFormatter(formatter)
        
        logger.addHandler(fh)
        logger.addHandler(ch)
        
    return logger

logger = setup_logger()

def ensure_directories_exist(*directories: str) -> None:
    """
    Ensures that the given directories exist, creating them if necessary.
    
    Args:
        *directories (str): Variable length argument list of directory paths.
    """
    for directory in directories:
        os.makedirs(directory, exist_ok=True)
        logger.info(f"Ensured directory exists: {directory}")
