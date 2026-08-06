"""
Diagnostic script to test Video Analysis pipeline directly and print any backend error details.
"""

import os
import cv2
import numpy as np
from app.core.vision import vision_engine
from app.config import settings

def test_video_processing():
    print("=" * 60)
    print("DIAGNOSTIC TEST: VIDEO PROCESSING PIPELINE")
    print("=" * 60)

    # Create a dummy 2-second test video if no test file exists
    test_video_path = os.path.join(settings.UPLOAD_DIR, "test_sample.mp4")
    out_video_path = os.path.join(settings.UPLOAD_DIR, "tracked_test_sample.mp4")
    os.makedirs(settings.UPLOAD_DIR, exist_ok=True)

    print(f"Creating test video: {test_video_path}...")
    fourcc = cv2.VideoWriter_fourcc(*'mp4v')
    writer = cv2.VideoWriter(test_video_path, fourcc, 30.0, (640, 480))
    
    # Generate 60 dummy frames (2 seconds)
    for i in range(60):
        img = np.zeros((480, 640, 3), dtype=np.uint8)
        cv2.putText(img, f"Frame {i}", (50, 240), cv2.FONT_HERSHEY_SIMPLEX, 1, (255, 255, 255), 2)
        writer.write(img)
    writer.release()
    print("✓ Created 60-frame dummy video file.")

    # Process video through VisionEngine
    print(f"Processing video through VisionEngine...")
    try:
        res = vision_engine.process_video_tracking(test_video_path, out_video_path)
        print(f"✓ Video processing completed successfully!")
        print(f"  • Filename: {res.filename}")
        print(f"  • URL: {res.processed_video_url}")
        print(f"  • Total Frames: {res.total_frames}")
        print(f"  • FPS: {res.processed_fps}")
        print(f"  • Statistics: {res.statistics}")
    except Exception as e:
        print(f"❌ Video processing failed with error:")
        import traceback
        traceback.print_exc()

if __name__ == "__main__":
    test_video_processing()
