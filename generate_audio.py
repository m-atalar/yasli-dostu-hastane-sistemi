from gtts import gTTS
import os

with open('video_script.txt', 'r', encoding='utf-8') as f:
    text = f.read()

tts = gTTS(text=text, lang='tr')
tts.save("voiceover.mp3")
print("Audio generated successfully.")
