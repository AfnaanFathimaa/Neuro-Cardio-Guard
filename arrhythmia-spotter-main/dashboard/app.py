import os
import numpy as np
import matplotlib.pyplot as plt
import streamlit as st
from tensorflow.keras.models import load_model
from scripts.preprocess import load_record, bandpass_filter, segment_signal

st.title("Medi-Scan: ECG Arrhythmia Detection")

# --- Load the trained CNN model ---
model = load_model("models/arrhythmia_cnn.h5")

# --- Upload ECG record files ---
st.markdown(
    """
    **Upload all three MIT-BIH files for one record**  
    (`.hea`, `.dat`, `.atr`) with the same base name.
    """
)
uploaded_files = st.file_uploader(
    "Upload MIT-BIH Record Files",
    type=["hea", "dat", "atr"],
    accept_multiple_files=True,
)

if uploaded_files:
    # ---- Save uploaded files with a fixed base name "temp"
    os.makedirs("data/temp", exist_ok=True)
    base_path = "data/temp/temp"
    for f in uploaded_files:
        # Preserve extension but force the same base name "temp"
        ext = os.path.splitext(f.name)[1]
        with open(base_path + ext, "wb") as out:
            out.write(f.getbuffer())

    # ---- Load signal & annotations
    try:
        signal, ann = load_record(base_path)  # <— NO extension
    except Exception as e:
        st.error(f"Failed to read record: {e}")
        st.stop()

    # ---- Preprocess
    filtered = bandpass_filter(signal)
    segments, _ = segment_signal(filtered, ann)

    # ---- Model prediction
    segments_input = segments[..., np.newaxis]
    preds = model.predict(segments_input)
    pred_labels = np.argmax(preds, axis=1)

    # ---- Determine abnormality
    abnormal_ratio = np.mean(pred_labels)           # fraction abnormal
    confidence = float(np.max(np.mean(preds, axis=0)))  # rough confidence

    # ---- Summary based on model output
    if abnormal_ratio > 0.3:   # you can tune this threshold
        st.subheader("ECG Analysis: **Abnormal**")
        st.write(f"Confidence Level: {confidence:.0%}")
        st.write("Possible arrhythmia detected.")
    else:
        st.subheader("ECG Analysis: **Normal**")
        st.write(f"Confidence Level: {confidence:.0%}")
        st.write("Regular rhythm detected.")
        st.write(".")

    # ---- Plot full signal & highlight abnormal segments
    fig, ax = plt.subplots(figsize=(10, 3))
    ax.plot(filtered, color="blue")
    window_size = segments.shape[1]
    for i, label in enumerate(pred_labels):
        if label == 1:
            start = i * window_size
            end = start + window_size
            ax.axvspan(start, end, color="red", alpha=0.3)
    ax.set_title("ECG Signal with Abnormal Segments Highlighted")
    ax.set_xlabel("Sample")
    ax.set_ylabel("Amplitude (mV)")
    st.pyplot(fig)

    # ---- Optional raw predictions
    st.write("Predicted labels (0 = Normal, 1 = Abnormal):")
    st.write(pred_labels)
