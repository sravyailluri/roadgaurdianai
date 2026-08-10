from __future__ import annotations

import io
from typing import Any, Dict, Iterator

import torch
import torchaudio
import soundfile as sf
from datasets import load_dataset, Audio
from torch.utils.data import IterableDataset


class AudioSetInstructionLoader(IterableDataset):
    """Stream and preprocess AudioSet instructions using safe decoding stripping."""

    def __init__(
        self,
        dataset_name: str = "mesolitica/AudioSet-Audio-Instructions",
        split: str = "500k_part1_nonspeech",
        target_sample_rate: int = 16000,
        frame_length: int = 16000,
        streaming: bool = True,
    ) -> None:
        super().__init__()
        self.dataset_name = dataset_name
        self.split = split
        self.target_sample_rate = int(target_sample_rate)
        self.frame_length = int(frame_length)
        self.streaming = streaming

    def __iter__(self) -> Iterator[Dict[str, Any]]:
        dataset = load_dataset(
            self.dataset_name,
            split=self.split,
            streaming=self.streaming,
        )
        
        # Safely disable native decoding on the audio field to avoid torchcodec dependency
        if "audio_filename" in dataset.features:
            dataset = dataset.cast_column("audio_filename", Audio(decode=False))

        for example in dataset:
            audio_field = example.get("audio_filename")
            raw_array = None
            orig_sr = self.target_sample_rate

            if isinstance(audio_field, dict) and audio_field.get("bytes"):
                try:
                    array, orig_sr = sf.read(io.BytesIO(audio_field["bytes"]))
                    raw_array = torch.as_tensor(array, dtype=torch.float32)
                except Exception:
                    pass

            if raw_array is None:
                continue

            waveform = self._process_waveform(raw_array, orig_sr)
            instruction = example.get("question") or example.get("metadata") or ""
            
            yield {
                "waveform": waveform,
                "instruction": str(instruction),
                "label": 0,
            }

    def _process_waveform(self, raw_array: torch.Tensor, orig_sr: int) -> torch.Tensor:
        waveform = raw_array.to(dtype=torch.float32)
        if waveform.ndim == 1:
            waveform = waveform.unsqueeze(0)
        elif waveform.ndim > 1:
            waveform = waveform[:1]

        if orig_sr != self.target_sample_rate:
            resampler = torchaudio.transforms.Resample(orig_freq=orig_sr, new_freq=self.target_sample_rate)
            waveform = resampler(waveform)

        waveform = waveform.squeeze(0)
        peak = waveform.abs().amax().clamp_min(1e-6)
        waveform = torch.clamp(waveform / peak, -1.0, 1.0)

        current_length = waveform.shape[-1]
        if current_length < self.frame_length:
            waveform = torch.nn.functional.pad(waveform, (0, self.frame_length - current_length))
        else:
            waveform = waveform[: self.frame_length]

        return waveform.unsqueeze(0)