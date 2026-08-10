from __future__ import annotations

from datetime import datetime, timezone
from typing import Dict

import torch

from data.dataset_loader import AudioSetInstructionLoader
from pipeline.fusion_engine import AccidentDetectionPipeline


def _synthetic_audio_from_instruction(instruction: str, sample_rate: int = 16000) -> torch.Tensor:
    seed_value = sum(ord(char) for char in instruction) % 97
    time_axis = torch.linspace(0, 1, sample_rate)
    carrier = torch.sin(2 * torch.pi * (110 + seed_value) * time_axis)
    modulation = torch.sin(2 * torch.pi * (seed_value + 3) * time_axis) * 0.15
    impulse = torch.zeros_like(time_axis)
    impulse[seed_value * 10 : min(sample_rate, seed_value * 10 + 40)] = 1.0
    return carrier * 0.08 + modulation + impulse * 0.2


def _extract_waveform(sample: Dict[str, torch.Tensor]) -> torch.Tensor:
    waveform = sample.get("waveform")
    if waveform is None:
        waveform = _synthetic_audio_from_instruction(str(sample.get("instruction", "")))
        waveform = waveform.unsqueeze(0)
    if waveform.ndim == 1:
        waveform = waveform.unsqueeze(0)
    return waveform


def main() -> None:
    print("Initializing dataset loader and accident detection pipeline...")
    # Look for this in main.py:
    dataset_loader = AudioSetInstructionLoader(split="500k_part1_nonspeech")
    pipeline = AccidentDetectionPipeline()

    dataset_iterator = iter(dataset_loader)
    vision_scores = [0.3, 0.6, 0.92]

    print("Starting 3-frame simulated highway monitoring loop...")
    for frame_index, visual_confidence in enumerate(vision_scores, start=1):
        try:
            sample = next(dataset_iterator)
        except Exception as exc:
            import traceback
            print(f"\n--- DEBUG TRACEBACK FOR FRAME {frame_index} ---")
            traceback.print_exc()
            print("-------------------------------------------\n")
            sample = {
                "waveform": _synthetic_audio_from_instruction(f"frame-{frame_index}"),
                "instruction": f"synthetic frame {frame_index}",
                "label": 0,
            }

        waveform = _extract_waveform(sample)
        instruction = str(sample.get("instruction", ""))

        evaluation = pipeline.evaluate_stream(
            raw_audio=waveform,
            visual_confidence=visual_confidence,
            camera_id=f"HIGHWAY_CAM_{frame_index:02d}",
            timestamp=datetime.now(timezone.utc),
        )

        print(
            {
                "frame": frame_index,
                "instruction": instruction,
                "visual_confidence": visual_confidence,
                "evaluation": {
                    "camera_id": evaluation["camera_id"],
                    "vision_score": evaluation["vision_score"],
                    "audio_anomaly_score": evaluation["audio_anomaly_score"],
                    "fused_score": evaluation["fused_score"],
                    "action_required": evaluation["action_required"],
                    "alert": evaluation["alert"],
                },
            }
        )

    print("Monitoring run complete.")


if __name__ == "__main__":
    main()

    from pipeline.accident_detection_pipeline import run_stream_pipeline

if __name__ == "__main__":
    # Runs your streaming pipeline
    run_stream_pipeline()
