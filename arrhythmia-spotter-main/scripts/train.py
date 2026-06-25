import os
import numpy as np
import wfdb
from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import Conv1D, MaxPooling1D, Flatten, Dense, Dropout
from tensorflow.keras.utils import to_categorical
from scipy.signal import butter, filtfilt

# Simple bandpass filter
def bandpass_filter(signal, low=0.5, high=40, fs=360):
    b, a = butter(1, [low/(fs/2), high/(fs/2)], btype='band')
    return filtfilt(b, a, signal)

# Load record and annotations
def load_record(record_name):
    record = wfdb.rdrecord(record_name)
    signal = record.p_signal[:, 0]
    signal = bandpass_filter(signal)
    ann = wfdb.rdann(record_name, 'atr')
    return signal, ann

# Segment signal into windows
def segment_signal(signal, ann, window_size=360):
    segments, labels = [], []
    for i in range(0, len(signal)-window_size, window_size):
        seg = signal[i:i+window_size]
        label = 0  # Normal by default
        for s, sym in zip(ann.sample, ann.symbol):
            if i <= s < i+window_size and sym not in ['N', 'L', 'R']:
                label = 1  # Abnormal
        segments.append(seg)
        labels.append(label)
    return np.array(segments), np.array(labels)

# Load all records
records = ['100','101']
X_all, y_all = [], []

for r in records:
    sig, ann = load_record(f"data/mitbih-arrhythmia/{r}")
    segs, labels = segment_signal(sig, ann)
    X_all.append(segs)
    y_all.append(labels)

X_all = np.concatenate(X_all)[..., np.newaxis]
y_all = to_categorical(np.concatenate(y_all))

# Build simple CNN
model = Sequential([
    Conv1D(32, 5, activation='relu', input_shape=(360, 1)),
    MaxPooling1D(2),
    Conv1D(64, 5, activation='relu'),
    MaxPooling1D(2),
    Flatten(),
    Dense(64, activation='relu'),
    Dropout(0.5),
    Dense(2, activation='softmax')
])

model.compile(optimizer='adam', loss='categorical_crossentropy', metrics=['accuracy'])
print("Starting training...")
model.fit(X_all, y_all, epochs=5, batch_size=32, validation_split=0.2)

# Save the trained model
os.makedirs('models', exist_ok=True)
model.save('models/arrhythmia_cnn.h5')
print("Model saved successfully!")
