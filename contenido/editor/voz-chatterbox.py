"""La voz gratis de Sufix (Chatterbox, sin ElevenLabs). La llama crudo-chatterbox.mjs, no se corre a mano.
Uso: chatterbox/venv/Scripts/python.exe -I voz-chatterbox.py <pedido.json> <salida.wav>
pedido.json: {texto, ref, exaggeration, cfg, temperature, seed}"""
import json, os, sys

pedido = json.load(open(sys.argv[1], encoding="utf-8"))
import torch, torchaudio
from chatterbox.mtl_tts import ChatterboxMultilingualTTS

torch.set_num_threads(os.cpu_count() or 4)
modelo = ChatterboxMultilingualTTS.from_pretrained(device="cpu")
torch.manual_seed(pedido.get("seed", 7))
wav = modelo.generate(pedido["texto"], language_id="es", audio_prompt_path=pedido["ref"],
                      exaggeration=pedido.get("exaggeration", 0.65), cfg_weight=pedido.get("cfg", 0.4),
                      temperature=pedido.get("temperature", 0.8))
torchaudio.save(sys.argv[2], wav, modelo.sr)
print("ok", round(wav.shape[-1] / modelo.sr, 2), "s")
