import wfdb
import numpy as np
from scipy.signal import butter, filtfilt

# Example: bandpass filter
def bandpass_filter(signal, low=0.5, high=40, fs=360):
    b, a = butter(1, [low/(fs/2), high/(fs/2)], btype='band')
    return filtfilt(b, a, signal)

def load_record(record_name):
    # Load ECG signal
    record = wfdb.rdrecord(record_name)
    signal = record.p_signal[:, 0]  # Lead 1
    signal = bandpass_filter(signal)
    
    # Load annotations
    ann = wfdb.rdann(record_name, 'atr')
    return signal, ann

def segment_signal(signal, ann, window_size=360):
    # Segment signal into windows for CNN
    segments = []
    labels = []
    for i in range(0, len(signal)-window_size, window_size):
        seg = signal[i:i+window_size]
        # label based on annotations in this window
        label = 0  # Normal by default
        for s, sym in zip(ann.sample, ann.symbol):
            if i <= s < i+window_size and sym not in ['N', 'L', 'R']:
                label = 1  # Abnormal
        segments.append(seg)
        labels.append(label)
    return np.array(segments), np.array(labels)
