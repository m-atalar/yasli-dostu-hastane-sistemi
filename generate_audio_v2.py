import asyncio
import edge_tts

TEXT = """
Merhaba! Karşınızda, yaşlılarımız için özel olarak tasarlanmış Hastane Yönetim Sistemi.
Bu sistem, büyük yazıları, yüksek kontrastlı renkleri ve sade arayüzü ile teknolojiyi herkes için erişilebilir kılıyor.
Giriş yapmak çok kolay. Sadece TC kimlik numaranızı ve şifrenizi girin.
Ana menüde ihtiyacınız olan her şey elinizin altında. Karmaşık menüler yok, sadece net seçenekler var.
Randevu almak hiç bu kadar kolay olmamıştı. Bölümünüzü ve doktorunuzu seçin, saati belirleyin ve onaylayın. İşte bu kadar!
Reçetelerinizi ve tahlil sonuçlarınızı tek bir tıkla, okunaklı bir şekilde görüntüleyebilirsiniz.
Sağlığınız bizim için değerli. Teknolojiyi sizin için sadeleştirdik.
"""

VOICE = "tr-TR-AhmetNeural"
OUTPUT_FILE = "voiceover_male.mp3"

async def amain():
    communicate = edge_tts.Communicate(TEXT, VOICE, rate="+10%")
    await communicate.save(OUTPUT_FILE)

if __name__ == "__main__":
    loop = asyncio.get_event_loop_policy().get_event_loop()
    try:
        loop.run_until_complete(amain())
    finally:
        loop.close()
