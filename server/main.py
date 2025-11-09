from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel 
import torch 
from transformers import pipeline
import os
from dotenv import load_dotenv

load_dotenv()

MODEL_NAME = os.getenv("NLLB_MODEL_NAME")
SOURCE_LANG = "arz_Arab"
TARGET_LANG = "eng_Latn"

FRONTEND_URL = os.getenv("FRONTEND_HOSTS").split(",")
app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=FRONTEND_URL, 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class TranslationRequest(BaseModel):
    text: str

@app.on_event("startup")
async def load_model():
    global translator 
    device = 0 if torch.cuda.is_available() else -1
    print(f"Loading NLLB model on {'GPU' if device == 0 else 'CPU'} ...")

    try:
        translator = pipeline(
            "translation",
            model=MODEL_NAME,
            src_lang=SOURCE_LANG,
            tgt_lang=TARGET_LANG,
            device=device,
            torch_dtype=torch.float16 if device >= 0 else torch.float32
        )
        print(" NLLB Model loaded successfully.")
    except Exception as e:
        print(f"Failed to load model: {str(e)}")
        translator = None


@app.get("/")
def read_root():
    return {"message": "Welcome to Tunisian to English Translation API"}

@app.post("/translate")
async def translate_text(request: TranslationRequest):
    if translator is None:
        return {"error": "Model not loaded"}

    text_tounsi = request.text
    try: 
        result = translator(text_tounsi)
        english_translation = result[0]['translation_text']
        return {"english_translation": english_translation}
    except Exception as e:
        return {"error": str(e)}