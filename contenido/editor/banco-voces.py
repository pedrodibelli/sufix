"""Baja clips de unas pocas voces del banco de Google de espanol argentino (OpenSLR 61, CC BY-SA 4.0)
y arma una referencia de ~12 s por voz. Uso: python -I bajar_banco.py <carpeta_destino>"""
import json, os, subprocess, sys, urllib.request, collections

DEST = sys.argv[1]
API = "https://datasets-server.huggingface.co/rows?dataset=ylacombe/google-argentinian-spanish&config={c}&split=train&offset={o}&length=100"
POR_GENERO = 3
CLIPS = 6

def traer(url):
    with urllib.request.urlopen(url, timeout=60) as r:
        return r.read()

for genero in ("male", "female"):
    filas = []
    for o in range(0, 600, 100):
        d = json.loads(traer(API.format(c=genero, o=o)))
        filas += [f["row"] for f in d["rows"]]
    por_voz = collections.defaultdict(list)
    for f in filas:
        por_voz[f["speaker_id"]].append(f)
    elegidas = sorted(por_voz.items(), key=lambda kv: -len(kv[1]))[:POR_GENERO]
    for spk, fs in elegidas:
        carpeta = os.path.join(DEST, f"{genero}_{spk}")
        os.makedirs(carpeta, exist_ok=True)
        partes = []
        for i, f in enumerate(fs[:CLIPS]):
            src = f["audio"][0]["src"]
            crudo = os.path.join(carpeta, f"{i}.wav")
            with open(crudo, "wb") as fh:
                fh.write(traer(src))
            limpio = os.path.join(carpeta, f"{i}_l.wav")
            recorte = "silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse"
            subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", crudo, "-af", recorte, "-ar", "24000", "-ac", "1", limpio], check=True)
            partes.append(limpio)
        lista = os.path.join(carpeta, "lista.txt")
        with open(lista, "w") as fh:
            fh.write("".join(f"file '{os.path.basename(p)}'\n" for p in partes))
        ref = os.path.join(DEST, f"{genero}_{spk}.wav")
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", lista, "-t", "12", ref], check=True)
        print(genero, spk, len(fs), "clips ->", ref)
