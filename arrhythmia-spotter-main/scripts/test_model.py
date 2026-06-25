from tensorflow.keras.models import load_model
import numpy as np

# Load the trained model
model = load_model('models/arrhythmia_cnn.h5')

# Create a dummy input segment (1 window of 360 samples, 1 channel)
X_dummy = np.random.rand(1, 360, 1)

# Make a prediction
pred = model.predict(X_dummy)

# Print the results
print("Prediction probabilities:", pred)
print("Predicted class:", "Abnormal" if np.argmax(pred) else "Normal")
