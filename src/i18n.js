// Simple language switcher. The page is written in English; this file swaps
// visible English text for a translation when another language is chosen.
// Phone models, prices and numbers are not in the list, so they never change.
// Order of each list: Spanish, Russian, Portuguese, French, Indonesian, Hindi.

export const LANGS = [
  { code: "en", name: "English" },
  { code: "es", name: "Español" },
  { code: "ru", name: "Русский" },
  { code: "pt", name: "Português" },
  { code: "fr", name: "Français" },
  { code: "id", name: "Bahasa Indonesia" },
  { code: "hi", name: "हिन्दी" },
];

const D = {
  "Services": ["Servicios", "Услуги", "Serviços", "Services", "Layanan", "सेवाएँ"],
  "Refund Policy": ["Política de reembolso", "Возврат денег", "Política de reembolso", "Politique de remboursement", "Kebijakan refund", "रिफंड नीति"],
  "About": ["Acerca de", "О сервисе", "Sobre", "À propos", "Tentang", "हमारे बारे में"],
  "How it works": ["Cómo funciona", "Как это работает", "Como funciona", "Comment ça marche", "Cara kerja", "कैसे काम करता है"],
  "Features": ["Características", "Особенности", "Recursos", "Atouts", "Fitur", "विशेषताएँ"],
  "FAQ": ["Preguntas", "Вопросы", "Perguntas", "FAQ", "Tanya jawab", "सवाल-जवाब"],
  "Unlock Now": ["Desbloquear", "Заказать", "Desbloquear", "Débloquer", "Buka Kunci", "अनलॉक करें"],
  "Language": ["Idioma", "Язык", "Idioma", "Langue", "Bahasa", "भाषा"],
  "Theme": ["Tema", "Тема", "Tema", "Thème", "Tema", "थीम"],
  "Day mode": ["Modo día", "Дневной режим", "Modo dia", "Mode jour", "Mode siang", "दिन मोड"],
  "Night mode": ["Modo noche", "Ночной режим", "Modo noite", "Mode nuit", "Mode malam", "रात मोड"],
  "Xiaomi Bootloader Unlock,": ["Desbloqueo de bootloader Xiaomi,", "Разблокировка загрузчика Xiaomi,", "Desbloqueio de bootloader Xiaomi,", "Déblocage du bootloader Xiaomi,", "Buka Bootloader Xiaomi,", "Xiaomi बूटलोडर अनलॉक,"],
  "Custom ROM & Root Service": ["servicio de ROM personalizada y Root", "кастомные прошивки и Root", "ROM personalizada e serviço Root", "ROM personnalisée et Root", "Custom ROM & Layanan Root", "कस्टम रोम और रूट सर्विस"],
  "I unlock the bootloader on Xiaomi, Redmi and Poco phones, including supported China models. I do instant bootloader unlock for Global and India ROM, usually in 15 to 25 minutes. I also do root and custom ROM. Choose your phone below and send me your request.": [
    "Desbloqueo el bootloader de teléfonos Xiaomi, Redmi y Poco, incluidos los modelos de China compatibles. Hago desbloqueo instantáneo para ROM Global e India, normalmente en 15 a 25 minutos. También hago root y ROM personalizada. Elige tu teléfono abajo y envíame tu solicitud.",
    "Я разблокирую загрузчик на телефонах Xiaomi, Redmi и Poco, включая поддерживаемые китайские модели. Мгновенная разблокировка для Global и India ROM, обычно за 15–25 минут. Также делаю root и кастомные прошивки. Выберите телефон ниже и отправьте мне запрос.",
    "Eu desbloqueio o bootloader de celulares Xiaomi, Redmi e Poco, incluindo modelos da China compatíveis. Faço desbloqueio instantâneo para ROM Global e Índia, normalmente em 15 a 25 minutos. Também faço root e ROM personalizada. Escolha seu celular abaixo e envie seu pedido.",
    "Je débloque le bootloader des téléphones Xiaomi, Redmi et Poco, y compris les modèles chinois compatibles. Déblocage instantané pour les ROM Global et Inde, en général en 15 à 25 minutes. Je fais aussi le root et les ROM personnalisées. Choisissez votre téléphone ci-dessous et envoyez-moi votre demande.",
    "Saya membuka bootloader ponsel Xiaomi, Redmi, dan Poco, termasuk model China yang didukung. Saya melakukan buka kunci instan untuk ROM Global dan India, biasanya dalam 15 sampai 25 menit. Saya juga mengerjakan root dan custom ROM. Pilih ponsel Anda di bawah dan kirim permintaan ke saya.",
    "मैं Xiaomi, Redmi और Poco फ़ोन का बूटलोडर अनलॉक करता हूँ, जिसमें समर्थित चाइना मॉडल भी शामिल हैं। Global और India ROM के लिए तुरंत अनलॉक, आमतौर पर 15 से 25 मिनट में। मैं रूट और कस्टम रोम भी करता हूँ। नीचे अपना फ़ोन चुनें और मुझे अपनी रिक्वेस्ट भेजें।"],
  "450+ devices unlocked": ["450+ dispositivos desbloqueados", "450+ устройств разблокировано", "450+ aparelhos desbloqueados", "450+ appareils débloqués", "450+ perangkat dibuka", "450+ डिवाइस अनलॉक किए"],
  "48-hour refund": ["Reembolso en 48 horas", "Возврат за 48 часов", "Reembolso em 48 horas", "Remboursement sous 48 h", "Refund dalam 48 jam", "48 घंटे में रिफंड"],
  "Instant unlock, 15 to 25 minutes": ["Desbloqueo instantáneo, 15 a 25 minutos", "Мгновенная разблокировка, 15–25 минут", "Desbloqueio instantâneo, 15 a 25 minutos", "Déblocage instantané, 15 à 25 minutes", "Buka kunci instan, 15 sampai 25 menit", "तुरंत अनलॉक, 15 से 25 मिनट"],
  "Reviews in Telegram": ["Reseñas en Telegram", "Отзывы в Telegram", "Avaliações no Telegram", "Avis sur Telegram", "Ulasan di Telegram", "Telegram में रिव्यू"],
  "Telegram members": ["miembros de Telegram", "участников Telegram", "membros no Telegram", "membres Telegram", "anggota Telegram", "Telegram सदस्य"],
  "15 min": ["15 min", "15 мин", "15 min", "15 min", "15 menit", "15 मिनट"],
  "average unlock time": ["tiempo medio de desbloqueo", "среднее время разблокировки", "tempo médio de desbloqueio", "temps moyen de déblocage", "rata-rata waktu buka kunci", "औसत अनलॉक समय"],
  "What do you need?": ["¿Qué necesitas?", "Что вам нужно?", "O que você precisa?", "De quoi avez-vous besoin ?", "Apa yang Anda butuhkan?", "आपको क्या चाहिए?"],
  "I need professional help": ["Necesito ayuda profesional", "Мне нужна помощь специалиста", "Preciso de ajuda profissional", "J'ai besoin d'une aide professionnelle", "Saya butuh bantuan profesional", "मुझे प्रोफेशनल मदद चाहिए"],
  "Bootloader Unlock, Custom ROM or Root on your phone.": ["Desbloqueo de bootloader, ROM personalizada o Root en tu teléfono.", "Разблокировка загрузчика, кастомная прошивка или Root на вашем телефоне.", "Desbloqueio de bootloader, ROM personalizada ou Root no seu celular.", "Déblocage du bootloader, ROM personnalisée ou Root sur votre téléphone.", "Buka bootloader, Custom ROM, atau Root di ponsel Anda.", "आपके फ़ोन पर बूटलोडर अनलॉक, कस्टम रोम या रूट।"],
  "No, I just need the Permission Granted Xiaomi Account": ["No, solo necesito la cuenta Xiaomi con permiso concedido", "Нет, мне нужен только аккаунт Xiaomi с выданным разрешением", "Não, só preciso da conta Xiaomi com permissão concedida", "Non, j'ai seulement besoin du compte Xiaomi avec autorisation accordée", "Tidak, saya hanya butuh akun Xiaomi dengan izin yang sudah diberikan", "नहीं, मुझे सिर्फ़ परमिशन ग्रांटेड Xiaomi अकाउंट चाहिए"],
  "Permission Granted Account": ["Cuenta con permiso concedido", "Аккаунт с выданным разрешением", "Conta com permissão concedida", "Compte avec autorisation accordée", "Akun dengan izin diberikan", "परमिशन ग्रांटेड अकाउंट"],
  "Account only, no guidance and no assistance. Price fixed, no negotiation.": ["Solo la cuenta, sin guía ni asistencia. Precio fijo, sin negociación.", "Только аккаунт, без инструкций и помощи. Цена фиксированная, без торга.", "Apenas a conta, sem orientação nem assistência. Preço fixo, sem negociação.", "Compte seul, sans guidage ni assistance. Prix fixe, non négociable.", "Hanya akun, tanpa panduan dan tanpa bantuan. Harga tetap, tidak bisa ditawar.", "सिर्फ़ अकाउंट, कोई गाइडेंस या मदद नहीं। कीमत तय है, मोलभाव नहीं।"],
  "Buy on Telegram": ["Comprar por Telegram", "Купить в Telegram", "Comprar no Telegram", "Acheter sur Telegram", "Beli lewat Telegram", "Telegram पर खरीदें"],
  "Buy by Email": ["Comprar por correo", "Купить по e-mail", "Comprar por e-mail", "Acheter par e-mail", "Beli lewat email", "ईमेल से खरीदें"],
  "Select your device": ["Selecciona tu dispositivo", "Выберите устройство", "Selecione seu aparelho", "Sélectionnez votre appareil", "Pilih perangkat Anda", "अपना डिवाइस चुनें"],
  "Choose your model, region and the service you need, then send it to me.": ["Elige tu modelo, región y el servicio que necesitas, y envíamelo.", "Выберите модель, регион и нужную услугу, затем отправьте мне.", "Escolha seu modelo, região e o serviço que precisa, e envie para mim.", "Choisissez votre modèle, votre région et le service voulu, puis envoyez-moi le tout.", "Pilih model, wilayah, dan layanan yang Anda butuhkan, lalu kirim ke saya.", "अपना मॉडल, रीजन और ज़रूरी सेवा चुनें, फिर मुझे भेजें।"],
  "Your Xiaomi model": ["Tu modelo Xiaomi", "Ваша модель Xiaomi", "Seu modelo Xiaomi", "Votre modèle Xiaomi", "Model Xiaomi Anda", "आपका Xiaomi मॉडल"],
  "Select a model": ["Selecciona un modelo", "Выберите модель", "Selecione um modelo", "Sélectionnez un modèle", "Pilih model", "मॉडल चुनें"],
  "Other (type your model)": ["Otro (escribe tu modelo)", "Другое (введите модель)", "Outro (digite seu modelo)", "Autre (saisissez votre modèle)", "Lainnya (ketik model Anda)", "अन्य (अपना मॉडल लिखें)"],
  "Your region": ["Tu región", "Ваш регион", "Sua região", "Votre région", "Wilayah Anda", "आपका रीजन"],
  "Select a region": ["Selecciona una región", "Выберите регион", "Selecione uma região", "Sélectionnez une région", "Pilih wilayah", "रीजन चुनें"],
  "Global": ["Global", "Global", "Global", "Global", "Global", "Global"],
  "China": ["China", "Китай", "China", "Chine", "China", "चीन"],
  "India": ["India", "Индия", "Índia", "Inde", "India", "भारत"],
  "EEA (Europe)": ["EEE (Europa)", "ЕЭЗ (Европа)", "EEE (Europa)", "EEE (Europe)", "EEA (Eropa)", "EEA (यूरोप)"],
  "Indonesia": ["Indonesia", "Индонезия", "Indonésia", "Indonésie", "Indonesia", "इंडोनेशिया"],
  "Russia": ["Rusia", "Россия", "Rússia", "Russie", "Rusia", "रूस"],
  "Taiwan": ["Taiwán", "Тайвань", "Taiwan", "Taïwan", "Taiwan", "ताइवान"],
  "Other / Not sure": ["Otra / No estoy seguro", "Другое / Не уверен", "Outra / Não tenho certeza", "Autre / Pas sûr", "Lainnya / Tidak yakin", "अन्य / पता नहीं"],
  "Services you need": ["Servicios que necesitas", "Нужные услуги", "Serviços que você precisa", "Services dont vous avez besoin", "Layanan yang Anda butuhkan", "आपको जो सेवाएँ चाहिए"],
  "(Price fixed, no negotiation)": ["(Precio fijo, sin negociación)", "(Цена фиксированная, без торга)", "(Preço fixo, sem negociação)", "(Prix fixe, non négociable)", "(Harga tetap, tidak bisa ditawar)", "(कीमत तय है, मोलभाव नहीं)"],
  "Bootloader Unlock": ["Desbloqueo de bootloader", "Разблокировка загрузчика", "Desbloqueio de bootloader", "Déblocage du bootloader", "Buka Bootloader", "बूटलोडर अनलॉक"],
  "Custom ROM": ["ROM personalizada", "Кастомная прошивка", "ROM personalizada", "ROM personnalisée", "Custom ROM", "कस्टम रोम"],
  "Root": ["Root", "Root", "Root", "Root", "Root", "रूट"],
  "Send me your request": ["Envíame tu solicitud", "Отправьте мне запрос", "Envie seu pedido para mim", "Envoyez-moi votre demande", "Kirim permintaan Anda ke saya", "मुझे अपनी रिक्वेस्ट भेजें"],
  "Read before order": ["Leer antes de pedir", "Прочитайте перед заказом", "Leia antes de pedir", "À lire avant de commander", "Baca sebelum memesan", "ऑर्डर से पहले पढ़ें"],
  "Before you order": ["Antes de pedir", "Перед заказом", "Antes de pedir", "Avant de commander", "Sebelum memesan", "ऑर्डर से पहले"],
  "Refund policy": ["Política de reembolso", "Условия возврата", "Política de reembolso", "Politique de remboursement", "Kebijakan refund", "रिफंड नीति"],
  "Instant unlock usually takes 15 to 25 minutes. Each unlock is paid separately, so if you relock your phone and want it unlocked again, the unlock is paid again. Unlocking erases your data, so back up your phone first.": [
    "El desbloqueo instantáneo suele tardar de 15 a 25 minutos. Cada desbloqueo se paga por separado: si vuelves a bloquear el teléfono y quieres desbloquearlo otra vez, se paga de nuevo. Desbloquear borra tus datos, así que haz una copia de seguridad antes.",
    "Мгновенная разблокировка обычно занимает 15–25 минут. Каждая разблокировка оплачивается отдельно: если вы снова заблокируете телефон и захотите разблокировать его снова, оплата повторяется. Разблокировка стирает данные, поэтому сначала сделайте резервную копию.",
    "O desbloqueio instantâneo costuma levar de 15 a 25 minutos. Cada desbloqueio é pago separadamente: se você bloquear o celular de novo e quiser desbloqueá-lo outra vez, paga novamente. O desbloqueio apaga seus dados, então faça backup antes.",
    "Le déblocage instantané prend généralement 15 à 25 minutes. Chaque déblocage est payé séparément : si vous reverrouillez votre téléphone et voulez le débloquer à nouveau, il est payé à nouveau. Le déblocage efface vos données, sauvegardez donc votre téléphone avant.",
    "Buka kunci instan biasanya memakan waktu 15 sampai 25 menit. Setiap buka kunci dibayar terpisah, jadi jika Anda mengunci ponsel lagi dan ingin membukanya lagi, dibayar lagi. Buka kunci menghapus data Anda, jadi cadangkan ponsel terlebih dahulu.",
    "तुरंत अनलॉक में आमतौर पर 15 से 25 मिनट लगते हैं। हर अनलॉक का भुगतान अलग है, इसलिए अगर आप फ़ोन दोबारा लॉक करके फिर अनलॉक कराना चाहें तो दोबारा भुगतान होगा। अनलॉक से आपका डेटा मिट जाता है, इसलिए पहले फ़ोन का बैकअप लें।"],
  "Unlock time": ["Tiempo de desbloqueo", "Время разблокировки", "Tempo de desbloqueio", "Temps de déblocage", "Waktu buka kunci", "अनलॉक का समय"],
  "Instant unlock usually takes 15 to 25 minutes.": ["El desbloqueo instantáneo suele tardar de 15 a 25 minutos.", "Мгновенная разблокировка обычно занимает 15–25 минут.", "O desbloqueio instantâneo costuma levar de 15 a 25 minutos.", "Le déblocage instantané prend généralement 15 à 25 minutes.", "Buka kunci instan biasanya memakan waktu 15 sampai 25 menit.", "तुरंत अनलॉक में आमतौर पर 15 से 25 मिनट लगते हैं।"],
  "After you pay, we agree on an unlock time. I unlock your device at that time.": ["Después de pagar, acordamos una hora de desbloqueo. Desbloqueo tu dispositivo a esa hora.", "После оплаты мы согласуем время разблокировки. В это время я разблокирую ваше устройство.", "Depois do pagamento, combinamos um horário de desbloqueio. Desbloqueio seu aparelho nesse horário.", "Après le paiement, nous convenons d'une heure de déblocage. Je débloque votre appareil à ce moment-là.", "Setelah Anda membayar, kita sepakati waktu buka kunci. Saya membuka perangkat Anda pada waktu itu.", "भुगतान के बाद हम अनलॉक का समय तय करते हैं। मैं उसी समय आपका डिवाइस अनलॉक करता हूँ।"],
  "When I refund you": ["Cuándo te reembolso", "Когда я возвращаю деньги", "Quando eu reembolso", "Quand je vous rembourse", "Kapan saya refund", "मैं कब रिफंड देता हूँ"],
  "I do not unlock your device at the agreed time.": ["No desbloqueo tu dispositivo a la hora acordada.", "Я не разблокирую ваше устройство в согласованное время.", "Eu não desbloqueio seu aparelho no horário combinado.", "Je ne débloque pas votre appareil à l'heure convenue.", "Saya tidak membuka perangkat Anda pada waktu yang disepakati.", "मैं तय समय पर आपका डिवाइस अनलॉक नहीं करता।"],
  "I cannot unlock your device.": ["No puedo desbloquear tu dispositivo.", "Я не могу разблокировать ваше устройство.", "Eu não consigo desbloquear seu aparelho.", "Je ne peux pas débloquer votre appareil.", "Saya tidak bisa membuka perangkat Anda.", "मैं आपका डिवाइस अनलॉक नहीं कर पाता।"],
  "In these cases I send your refund within 48 hours.": ["En estos casos envío tu reembolso en 48 horas.", "В этих случаях я верну деньги в течение 48 часов.", "Nesses casos envio seu reembolso em até 48 horas.", "Dans ces cas, j'envoie votre remboursement sous 48 heures.", "Dalam kasus ini saya kirim refund Anda dalam 48 jam.", "इन मामलों में मैं 48 घंटे के अंदर आपका रिफंड भेज देता हूँ।"],
  "When I do not refund": ["Cuándo no reembolso", "Когда я не возвращаю деньги", "Quando eu não reembolso", "Quand je ne rembourse pas", "Kapan saya tidak refund", "मैं कब रिफंड नहीं देता"],
  "The problem is not on my side.": ["El problema no es de mi parte.", "Проблема не на моей стороне.", "O problema não é do meu lado.", "Le problème ne vient pas de moi.", "Masalahnya bukan dari pihak saya.", "समस्या मेरी तरफ़ से नहीं है।"],
  "You unlock the device yourself, by any method, after you pay.": ["Desbloqueas el dispositivo tú mismo, por cualquier método, después de pagar.", "Вы сами разблокируете устройство любым способом после оплаты.", "Você mesmo desbloqueia o aparelho, por qualquer método, depois de pagar.", "Vous débloquez l'appareil vous-même, par n'importe quelle méthode, après avoir payé.", "Anda membuka perangkat sendiri, dengan cara apa pun, setelah membayar.", "भुगतान के बाद आप किसी भी तरीके से डिवाइस खुद अनलॉक कर लेते हैं।"],
  "The unlock was successful.": ["El desbloqueo fue exitoso.", "Разблокировка прошла успешно.", "O desbloqueio foi bem-sucedido.", "Le déblocage a réussi.", "Buka kunci berhasil.", "अनलॉक सफल रहा।"],
  "Read this before you pay. Ask me if anything is not clear.": ["Lee esto antes de pagar. Pregúntame si algo no queda claro.", "Прочитайте это перед оплатой. Спросите меня, если что-то непонятно.", "Leia isto antes de pagar. Pergunte se algo não estiver claro.", "Lisez ceci avant de payer. Demandez-moi si quelque chose n'est pas clair.", "Baca ini sebelum membayar. Tanyakan jika ada yang kurang jelas.", "भुगतान से पहले इसे पढ़ें। कुछ साफ़ न हो तो मुझसे पूछें।"],
  "Devices unlocked": ["Dispositivos desbloqueados", "Устройств разблокировано", "Aparelhos desbloqueados", "Appareils débloqués", "Perangkat dibuka", "अनलॉक किए डिवाइस"],
  "Average unlock time": ["Tiempo medio de desbloqueo", "Среднее время разблокировки", "Tempo médio de desbloqueio", "Temps moyen de déblocage", "Rata-rata waktu buka kunci", "औसत अनलॉक समय"],
  "Refund window": ["Plazo de reembolso", "Срок возврата", "Prazo de reembolso", "Délai de remboursement", "Batas waktu refund", "रिफंड की अवधि"],
  "Support hours (CET)": ["Horario de soporte (CET)", "Часы поддержки (CET)", "Horário de suporte (CET)", "Heures de support (CET)", "Jam dukungan (CET)", "सपोर्ट का समय (CET)"],
  "Customer Proof": ["Pruebas de clientes", "Доказательства от клиентов", "Provas de clientes", "Preuves clients", "Bukti pelanggan", "ग्राहकों का सबूत"],
  "Real Customer Reviews": ["Reseñas reales de clientes", "Настоящие отзывы клиентов", "Avaliações reais de clientes", "Vrais avis de clients", "Ulasan pelanggan asli", "असली ग्राहक रिव्यू"],
  "Screenshots from completed orders. You can verify any image with Google Image Search.": ["Capturas de pedidos completados. Puedes verificar cualquier imagen con Google Imágenes.", "Скриншоты выполненных заказов. Любое изображение можно проверить через Google Images.", "Capturas de pedidos concluídos. Você pode verificar qualquer imagem com a Pesquisa de imagens do Google.", "Captures d'écran de commandes terminées. Vous pouvez vérifier chaque image avec Google Images.", "Tangkapan layar pesanan yang selesai. Anda bisa memverifikasi gambar mana pun dengan Google Image Search.", "पूरे हुए ऑर्डर के स्क्रीनशॉट। आप किसी भी इमेज को Google Image Search से जाँच सकते हैं।"],
  "of": ["de", "из", "de", "sur", "dari", "में से"],
  "Start unlocking": ["Empieza a desbloquear", "Начните разблокировку", "Comece a desbloquear", "Commencez le déblocage", "Mulai buka kunci", "अनलॉक शुरू करें"],
  "in four steps": ["en cuatro pasos", "за четыре шага", "em quatro passos", "en quatre étapes", "dalam empat langkah", "चार स्टेप में"],
  "Choose your device": ["Elige tu dispositivo", "Выберите устройство", "Escolha seu aparelho", "Choisissez votre appareil", "Pilih perangkat Anda", "अपना डिवाइस चुनें"],
  "Choose your model and service at the top of this page, then message me on Telegram or email.": ["Elige tu modelo y servicio en la parte superior de esta página y escríbeme por Telegram o correo.", "Выберите модель и услугу вверху страницы, затем напишите мне в Telegram или на почту.", "Escolha seu modelo e serviço no topo desta página e fale comigo no Telegram ou por e-mail.", "Choisissez votre modèle et votre service en haut de cette page, puis écrivez-moi sur Telegram ou par e-mail.", "Pilih model dan layanan di bagian atas halaman ini, lalu kirim pesan ke saya lewat Telegram atau email.", "इस पेज के ऊपर अपना मॉडल और सेवा चुनें, फिर मुझे Telegram या ईमेल पर मैसेज करें।"],
  "Pay and agree a time": ["Paga y acuerda una hora", "Оплатите и согласуйте время", "Pague e combine um horário", "Payez et convenez d'une heure", "Bayar dan sepakati waktu", "भुगतान करें और समय तय करें"],
  "After you pay, we agree on an unlock time. I unlock your device at that time. Instant unlock usually takes 15 to 25 minutes.": ["Después de pagar, acordamos una hora de desbloqueo. Desbloqueo tu dispositivo a esa hora. El desbloqueo instantáneo suele tardar de 15 a 25 minutos.", "После оплаты мы согласуем время разблокировки. В это время я разблокирую ваше устройство. Мгновенная разблокировка обычно занимает 15–25 минут.", "Depois do pagamento, combinamos um horário de desbloqueio. Desbloqueio seu aparelho nesse horário. O desbloqueio instantâneo costuma levar de 15 a 25 minutos.", "Après le paiement, nous convenons d'une heure de déblocage. Je débloque votre appareil à ce moment-là. Le déblocage instantané prend généralement 15 à 25 minutes.", "Setelah Anda membayar, kita sepakati waktu buka kunci. Saya membuka perangkat Anda pada waktu itu. Buka kunci instan biasanya memakan waktu 15 sampai 25 menit.", "भुगतान के बाद हम अनलॉक का समय तय करते हैं। मैं उसी समय आपका डिवाइस अनलॉक करता हूँ। तुरंत अनलॉक में आमतौर पर 15 से 25 मिनट लगते हैं।"],
  "Get unlocked": ["Recibe el desbloqueo", "Получите разблокировку", "Receba o desbloqueio", "Faites-vous débloquer", "Dapatkan buka kunci", "अनलॉक करवाएँ"],
  "I unlock your bootloader instantly at the agreed time. Keep your phone charged and your data backed up.": ["Desbloqueo tu bootloader al instante a la hora acordada. Mantén el teléfono cargado y tus datos respaldados.", "Я мгновенно разблокирую ваш загрузчик в согласованное время. Держите телефон заряженным, а данные — сохранёнными.", "Desbloqueio seu bootloader instantaneamente no horário combinado. Mantenha o celular carregado e seus dados com backup.", "Je débloque votre bootloader instantanément à l'heure convenue. Gardez votre téléphone chargé et vos données sauvegardées.", "Saya membuka bootloader Anda secara instan pada waktu yang disepakati. Pastikan ponsel terisi daya dan data sudah dicadangkan.", "मैं तय समय पर आपका बूटलोडर तुरंत अनलॉक करता हूँ। फ़ोन चार्ज रखें और डेटा का बैकअप लें।"],
  "Install ROM or root": ["Instala ROM o root", "Установите прошивку или root", "Instale ROM ou root", "Installez une ROM ou le root", "Pasang ROM atau root", "रोम या रूट इंस्टॉल करें"],
  "After the unlock you can install a custom ROM, root or recovery.": ["Tras el desbloqueo puedes instalar una ROM personalizada, root o recovery.", "После разблокировки можно установить кастомную прошивку, root или recovery.", "Após o desbloqueio você pode instalar uma ROM personalizada, root ou recovery.", "Après le déblocage, vous pouvez installer une ROM personnalisée, le root ou un recovery.", "Setelah dibuka, Anda bisa memasang custom ROM, root, atau recovery.", "अनलॉक के बाद आप कस्टम रोम, रूट या रिकवरी इंस्टॉल कर सकते हैं।"],
  "Know before you pay": ["Antes de pagar", "Узнайте перед оплатой", "Saiba antes de pagar", "À savoir avant de payer", "Ketahui sebelum membayar", "भुगतान से पहले जानें"],
  "Read this": ["Lee esto", "Прочитайте это", "Leia isto", "Lisez ceci", "Baca ini", "इसे पढ़ें"],
  "before you pay": ["antes de pagar", "перед оплатой", "antes de pagar", "avant de payer", "sebelum membayar", "भुगतान से पहले"],
  "Please read this before you pay.": ["Lee esto antes de pagar.", "Пожалуйста, прочитайте это перед оплатой.", "Leia isto antes de pagar.", "Lisez ceci avant de payer.", "Baca ini sebelum membayar.", "कृपया भुगतान से पहले इसे पढ़ें।"],
  "Instant unlock": ["Desbloqueo instantáneo", "Мгновенная разблокировка", "Desbloqueio instantâneo", "Déblocage instantané", "Buka kunci instan", "तुरंत अनलॉक"],
  "I unlock your bootloader instantly, usually in 15 to 25 minutes.": ["Desbloqueo tu bootloader al instante, normalmente en 15 a 25 minutos.", "Я мгновенно разблокирую ваш загрузчик, обычно за 15–25 минут.", "Desbloqueio seu bootloader instantaneamente, normalmente em 15 a 25 minutos.", "Je débloque votre bootloader instantanément, en général en 15 à 25 minutes.", "Saya membuka bootloader Anda secara instan, biasanya dalam 15 sampai 25 menit.", "मैं आपका बूटलोडर तुरंत अनलॉक करता हूँ, आमतौर पर 15 से 25 मिनट में।"],
  "Back up first": ["Haz una copia primero", "Сначала резервная копия", "Faça backup primeiro", "Sauvegardez d'abord", "Cadangkan dulu", "पहले बैकअप लें"],
  "Unlocking erases your data and carries some risk, so back up your phone before you start.": ["Desbloquear borra tus datos y conlleva cierto riesgo, así que haz una copia de seguridad antes de empezar.", "Разблокировка стирает данные и несёт определённый риск, поэтому сделайте резервную копию до начала.", "O desbloqueio apaga seus dados e envolve algum risco, então faça backup antes de começar.", "Le déblocage efface vos données et comporte un certain risque : sauvegardez votre téléphone avant de commencer.", "Buka kunci menghapus data Anda dan mengandung sedikit risiko, jadi cadangkan ponsel sebelum mulai.", "अनलॉक से आपका डेटा मिट जाता है और कुछ जोखिम भी होता है, इसलिए शुरू करने से पहले फ़ोन का बैकअप लें।"],
  "Price": ["Precio", "Цена", "Preço", "Prix", "Harga", "कीमत"],
  "Bootloader unlock starts at $12 (India ROM $12, Global ROM $22). The price is shown above before you message me.": ["El desbloqueo de bootloader empieza en $12 (ROM India $12, ROM Global $22). El precio se muestra arriba antes de escribirme.", "Разблокировка загрузчика от $12 (India ROM $12, Global ROM $22). Цена показана выше, до того как вы мне напишете.", "O desbloqueio de bootloader começa em $12 (ROM Índia $12, ROM Global $22). O preço aparece acima antes de você falar comigo.", "Le déblocage du bootloader commence à $12 (ROM Inde $12, ROM Global $22). Le prix s'affiche ci-dessus avant de m'écrire.", "Buka bootloader mulai dari $12 (ROM India $12, ROM Global $22). Harga ditampilkan di atas sebelum Anda menghubungi saya.", "बूटलोडर अनलॉक $12 से शुरू होता है (India ROM $12, Global ROM $22)। मुझे मैसेज करने से पहले कीमत ऊपर दिखती है।"],
  "Check your model": ["Verifica tu modelo", "Проверьте свою модель", "Verifique seu modelo", "Vérifiez votre modèle", "Periksa model Anda", "अपना मॉडल जाँचें"],
  "Not every phone can be unlocked. Ask me before you pay.": ["No todos los teléfonos se pueden desbloquear. Pregúntame antes de pagar.", "Не каждый телефон можно разблокировать. Спросите меня до оплаты.", "Nem todo celular pode ser desbloqueado. Pergunte antes de pagar.", "Tous les téléphones ne peuvent pas être débloqués. Demandez-moi avant de payer.", "Tidak semua ponsel bisa dibuka. Tanyakan dulu sebelum membayar.", "हर फ़ोन अनलॉक नहीं हो सकता। भुगतान से पहले मुझसे पूछें।"],
  "Live Support, 6:30 AM – 8:30 PM CET": ["Soporte en vivo, 6:30 – 20:30 CET", "Поддержка онлайн, 6:30 – 20:30 CET", "Suporte ao vivo, 6:30 – 20:30 CET", "Support en direct, 6h30 – 20h30 CET", "Dukungan langsung, 06.30 – 20.30 CET", "लाइव सपोर्ट, सुबह 6:30 – रात 8:30 CET"],
  "If you get stuck, message me on Telegram. I reply from 6:30 AM to 8:30 PM Central European Time.": ["Si te atascas, escríbeme por Telegram. Respondo de 6:30 a 20:30, hora de Europa Central.", "Если застряли, напишите мне в Telegram. Отвечаю с 6:30 до 20:30 по центральноевропейскому времени.", "Se travar, fale comigo no Telegram. Respondo das 6:30 às 20:30, horário da Europa Central.", "Si vous êtes bloqué, écrivez-moi sur Telegram. Je réponds de 6h30 à 20h30, heure d'Europe centrale.", "Jika Anda mengalami kendala, kirim pesan ke saya di Telegram. Saya membalas pukul 06.30 sampai 20.30 Waktu Eropa Tengah.", "अटक जाएँ तो मुझे Telegram पर मैसेज करें। मैं सुबह 6:30 से रात 8:30 (सेंट्रल यूरोपियन टाइम) तक जवाब देता हूँ।"],
  "Unlock again": ["Desbloquear otra vez", "Разблокировать снова", "Desbloquear de novo", "Débloquer à nouveau", "Buka kunci lagi", "दोबारा अनलॉक"],
  "If your phone gets relocked, message me and I can unlock it again. Each unlock is paid separately.": ["Si tu teléfono se vuelve a bloquear, escríbeme y puedo desbloquearlo otra vez. Cada desbloqueo se paga por separado.", "Если телефон снова заблокируется, напишите мне — я разблокирую его снова. Каждая разблокировка оплачивается отдельно.", "Se o celular for bloqueado de novo, fale comigo e posso desbloqueá-lo outra vez. Cada desbloqueio é pago separadamente.", "Si votre téléphone se reverrouille, écrivez-moi et je peux le débloquer à nouveau. Chaque déblocage est payé séparément.", "Jika ponsel Anda terkunci lagi, hubungi saya dan saya bisa membukanya lagi. Setiap buka kunci dibayar terpisah.", "अगर आपका फ़ोन दोबारा लॉक हो जाए तो मुझे मैसेज करें, मैं फिर अनलॉक कर सकता हूँ। हर अनलॉक का भुगतान अलग है।"],
  "Xiaomi, Redmi and Poco bootloader unlock": ["Desbloqueo de bootloader Xiaomi, Redmi y Poco", "Разблокировка загрузчика Xiaomi, Redmi и Poco", "Desbloqueio de bootloader Xiaomi, Redmi e Poco", "Déblocage du bootloader Xiaomi, Redmi et Poco", "Buka bootloader Xiaomi, Redmi, dan Poco", "Xiaomi, Redmi और Poco बूटलोडर अनलॉक"],
  "MiUnlock helps you unlock the bootloader on Xiaomi, Redmi and Poco phones. I do instant unlock for Global and India ROM, usually in 15 to 25 minutes.": ["MiUnlock te ayuda a desbloquear el bootloader de teléfonos Xiaomi, Redmi y Poco. Hago desbloqueo instantáneo para ROM Global e India, normalmente en 15 a 25 minutos.", "MiUnlock помогает разблокировать загрузчик на телефонах Xiaomi, Redmi и Poco. Мгновенная разблокировка для Global и India ROM, обычно за 15–25 минут.", "O MiUnlock ajuda você a desbloquear o bootloader de celulares Xiaomi, Redmi e Poco. Faço desbloqueio instantâneo para ROM Global e Índia, normalmente em 15 a 25 minutos.", "MiUnlock vous aide à débloquer le bootloader des téléphones Xiaomi, Redmi et Poco. Déblocage instantané pour les ROM Global et Inde, en général en 15 à 25 minutes.", "MiUnlock membantu Anda membuka bootloader ponsel Xiaomi, Redmi, dan Poco. Saya melakukan buka kunci instan untuk ROM Global dan India, biasanya dalam 15 sampai 25 menit.", "MiUnlock आपको Xiaomi, Redmi और Poco फ़ोन का बूटलोडर अनलॉक करने में मदद करता है। Global और India ROM के लिए तुरंत अनलॉक, आमतौर पर 15 से 25 मिनट में।"],
  "MIUI and HyperOS phones": ["Teléfonos con MIUI y HyperOS", "Телефоны с MIUI и HyperOS", "Celulares com MIUI e HyperOS", "Téléphones MIUI et HyperOS", "Ponsel MIUI dan HyperOS", "MIUI और HyperOS फ़ोन"],
  "Unlock support on MIUI and HyperOS depends on your model, region and software version. Send these details before you pay. China models are priced separately.": ["La compatibilidad con MIUI y HyperOS depende de tu modelo, región y versión de software. Envía estos datos antes de pagar. Los modelos de China tienen otro precio.", "Поддержка разблокировки на MIUI и HyperOS зависит от модели, региона и версии ПО. Пришлите эти данные до оплаты. Китайские модели оцениваются отдельно.", "O suporte a desbloqueio em MIUI e HyperOS depende do modelo, da região e da versão do software. Envie esses dados antes de pagar. Modelos da China têm preço separado.", "La prise en charge du déblocage sous MIUI et HyperOS dépend de votre modèle, de votre région et de la version du logiciel. Envoyez ces informations avant de payer. Les modèles chinois ont un tarif séparé.", "Dukungan buka kunci di MIUI dan HyperOS tergantung model, wilayah, dan versi perangkat lunak. Kirim detail ini sebelum membayar. Model China dihargai terpisah.", "MIUI और HyperOS पर अनलॉक सपोर्ट आपके मॉडल, रीजन और सॉफ़्टवेयर वर्शन पर निर्भर करता है। भुगतान से पहले ये जानकारी भेजें। चाइना मॉडल की कीमत अलग है।"],
  "Custom ROM and root": ["ROM personalizada y root", "Кастомная прошивка и root", "ROM personalizada e root", "ROM personnalisée et root", "Custom ROM dan root", "कस्टम रोम और रूट"],
  "After the bootloader is unlocked, you can install a custom ROM or root your phone. Unlocking erases your data, so back up your phone first.": ["Tras desbloquear el bootloader puedes instalar una ROM personalizada o hacer root a tu teléfono. Desbloquear borra tus datos, así que haz una copia de seguridad antes.", "После разблокировки загрузчика можно установить кастомную прошивку или получить root. Разблокировка стирает данные, поэтому сначала сделайте резервную копию.", "Depois de desbloquear o bootloader, você pode instalar uma ROM personalizada ou fazer root no celular. O desbloqueio apaga seus dados, então faça backup antes.", "Une fois le bootloader débloqué, vous pouvez installer une ROM personnalisée ou rooter votre téléphone. Le déblocage efface vos données, sauvegardez donc d'abord.", "Setelah bootloader dibuka, Anda bisa memasang custom ROM atau melakukan root. Buka kunci menghapus data Anda, jadi cadangkan ponsel terlebih dahulu.", "बूटलोडर अनलॉक होने के बाद आप कस्टम रोम इंस्टॉल कर सकते हैं या फ़ोन रूट कर सकते हैं। अनलॉक से डेटा मिट जाता है, इसलिए पहले बैकअप लें।"],
  "Bootloader unlock price and time": ["Precio y tiempo del desbloqueo de bootloader", "Цена и время разблокировки загрузчика", "Preço e tempo do desbloqueio de bootloader", "Prix et durée du déblocage du bootloader", "Harga dan waktu buka bootloader", "बूटलोडर अनलॉक की कीमत और समय"],
  "Xiaomi custom ROM service": ["Servicio de ROM personalizada Xiaomi", "Установка кастомных прошивок Xiaomi", "Serviço de ROM personalizada Xiaomi", "Service ROM personnalisée Xiaomi", "Layanan custom ROM Xiaomi", "Xiaomi कस्टम रोम सर्विस"],
  "Xiaomi root service": ["Servicio de root Xiaomi", "Root для Xiaomi", "Serviço de root Xiaomi", "Service de root Xiaomi", "Layanan root Xiaomi", "Xiaomi रूट सर्विस"],
  "Xiaomi, Redmi and Poco phone models": ["Modelos de teléfonos Xiaomi, Redmi y Poco", "Модели телефонов Xiaomi, Redmi и Poco", "Modelos de celulares Xiaomi, Redmi e Poco", "Modèles de téléphones Xiaomi, Redmi et Poco", "Model ponsel Xiaomi, Redmi, dan Poco", "Xiaomi, Redmi और Poco फ़ोन मॉडल"],
  "Got questions?": ["¿Tienes preguntas?", "Есть вопросы?", "Tem dúvidas?", "Des questions ?", "Ada pertanyaan?", "कोई सवाल?"],
  "Questions customers often ask me.": ["Preguntas que me hacen a menudo los clientes.", "Вопросы, которые мне часто задают клиенты.", "Perguntas que os clientes costumam me fazer.", "Questions que les clients me posent souvent.", "Pertanyaan yang sering diajukan pelanggan kepada saya.", "ग्राहक मुझसे अक्सर ये सवाल पूछते हैं।"],
  "Is instant unlock safe for my phone?": ["¿Es seguro el desbloqueo instantáneo para mi teléfono?", "Безопасна ли мгновенная разблокировка для моего телефона?", "O desbloqueio instantâneo é seguro para o meu celular?", "Le déblocage instantané est-il sûr pour mon téléphone ?", "Apakah buka kunci instan aman untuk ponsel saya?", "क्या तुरंत अनलॉक मेरे फ़ोन के लिए सुरक्षित है?"],
  "I unlock your device at the agreed time, usually in 15 to 25 minutes. Unlocking a bootloader usually erases the phone, so back up your data first.": ["Desbloqueo tu dispositivo a la hora acordada, normalmente en 15 a 25 minutos. Desbloquear un bootloader suele borrar el teléfono, así que haz una copia de tus datos primero.", "Я разблокирую ваше устройство в согласованное время, обычно за 15–25 минут. Разблокировка загрузчика обычно стирает телефон, поэтому сначала сохраните данные.", "Desbloqueio seu aparelho no horário combinado, normalmente em 15 a 25 minutos. Desbloquear o bootloader geralmente apaga o celular, então faça backup dos dados antes.", "Je débloque votre appareil à l'heure convenue, en général en 15 à 25 minutes. Débloquer un bootloader efface généralement le téléphone, sauvegardez donc vos données d'abord.", "Saya membuka perangkat Anda pada waktu yang disepakati, biasanya dalam 15 sampai 25 menit. Membuka bootloader biasanya menghapus isi ponsel, jadi cadangkan data Anda dulu.", "मैं तय समय पर आपका डिवाइस अनलॉक करता हूँ, आमतौर पर 15 से 25 मिनट में। बूटलोडर अनलॉक से आमतौर पर फ़ोन का डेटा मिट जाता है, इसलिए पहले बैकअप लें।"],
  "Can I use my own Mi account?": ["¿Puedo usar mi propia cuenta Mi?", "Можно ли использовать мой собственный Mi-аккаунт?", "Posso usar minha própria conta Mi?", "Puis-je utiliser mon propre compte Mi ?", "Bisakah saya memakai akun Mi saya sendiri?", "क्या मैं अपना Mi अकाउंट इस्तेमाल कर सकता हूँ?"],
  "Yes, you can. I can give unlock permission on your own Mi account.": ["Sí, puedes. Puedo dar el permiso de desbloqueo en tu propia cuenta Mi.", "Да, можно. Я могу выдать разрешение на разблокировку на вашем Mi-аккаунте.", "Sim, pode. Posso dar a permissão de desbloqueio na sua própria conta Mi.", "Oui, c'est possible. Je peux donner l'autorisation de déblocage sur votre propre compte Mi.", "Bisa. Saya dapat memberi izin buka kunci pada akun Mi Anda sendiri.", "हाँ, कर सकते हैं। मैं आपके अपने Mi अकाउंट पर अनलॉक परमिशन दे सकता हूँ।"],
  "Which devices are supported?": ["¿Qué dispositivos son compatibles?", "Какие устройства поддерживаются?", "Quais aparelhos são compatíveis?", "Quels appareils sont pris en charge ?", "Perangkat apa saja yang didukung?", "कौन-से डिवाइस सपोर्टेड हैं?"],
  "Xiaomi, Redmi and POCO phones that support bootloader unlocking. Support depends on the model and region, so message me both before you pay.": ["Teléfonos Xiaomi, Redmi y POCO que admiten desbloqueo de bootloader. Depende del modelo y la región, así que envíame ambos antes de pagar.", "Телефоны Xiaomi, Redmi и POCO, поддерживающие разблокировку загрузчика. Это зависит от модели и региона, поэтому напишите мне и то и другое до оплаты.", "Celulares Xiaomi, Redmi e POCO que permitem desbloqueio de bootloader. Depende do modelo e da região, então envie os dois antes de pagar.", "Les téléphones Xiaomi, Redmi et POCO qui prennent en charge le déblocage du bootloader. Cela dépend du modèle et de la région : envoyez-moi les deux avant de payer.", "Ponsel Xiaomi, Redmi, dan POCO yang mendukung pembukaan bootloader. Tergantung model dan wilayah, jadi kirim keduanya sebelum membayar.", "Xiaomi, Redmi और POCO फ़ोन जो बूटलोडर अनलॉक सपोर्ट करते हैं। यह मॉडल और रीजन पर निर्भर है, इसलिए भुगतान से पहले दोनों मुझे भेजें।"],
  "What happens if my unlock fails?": ["¿Qué pasa si mi desbloqueo falla?", "Что будет, если разблокировка не удастся?", "O que acontece se o desbloqueio falhar?", "Que se passe-t-il si le déblocage échoue ?", "Apa yang terjadi jika buka kunci gagal?", "अगर मेरा अनलॉक फ़ेल हो जाए तो?"],
  "If I cannot unlock your device, or I miss the agreed unlock time, I refund you within 48 hours. There is no refund if the problem is not on my side, if you unlock the device yourself after paying, or after a successful unlock.": ["Si no puedo desbloquear tu dispositivo, o no cumplo la hora acordada, te reembolso en 48 horas. No hay reembolso si el problema no es de mi parte, si desbloqueas el dispositivo tú mismo tras pagar, o tras un desbloqueo exitoso.", "Если я не могу разблокировать ваше устройство или не успеваю в согласованное время, я верну деньги в течение 48 часов. Возврата нет, если проблема не на моей стороне, если вы сами разблокировали устройство после оплаты или если разблокировка прошла успешно.", "Se eu não conseguir desbloquear seu aparelho, ou perder o horário combinado, reembolso em até 48 horas. Não há reembolso se o problema não for do meu lado, se você mesmo desbloquear o aparelho depois de pagar, ou após um desbloqueio bem-sucedido.", "Si je ne peux pas débloquer votre appareil, ou si je manque l'heure convenue, je vous rembourse sous 48 heures. Il n'y a pas de remboursement si le problème ne vient pas de moi, si vous débloquez l'appareil vous-même après avoir payé, ou après un déblocage réussi.", "Jika saya tidak bisa membuka perangkat Anda, atau melewatkan waktu yang disepakati, saya refund dalam 48 jam. Tidak ada refund jika masalahnya bukan dari pihak saya, jika Anda membuka perangkat sendiri setelah membayar, atau setelah buka kunci berhasil.", "अगर मैं आपका डिवाइस अनलॉक नहीं कर पाता, या तय समय चूक जाता हूँ, तो 48 घंटे में रिफंड देता हूँ। रिफंड नहीं मिलता अगर समस्या मेरी तरफ़ से नहीं है, अगर आप भुगतान के बाद डिवाइस खुद अनलॉक कर लेते हैं, या अनलॉक सफल होने के बाद।"],
  "Will I get banned by Xiaomi?": ["¿Xiaomi me va a banear?", "Заблокирует ли меня Xiaomi?", "A Xiaomi vai me banir?", "Xiaomi va-t-il me bannir ?", "Apakah saya akan diblokir Xiaomi?", "क्या Xiaomi मुझे बैन कर देगा?"],
  "I cannot control Xiaomi's rules, so I cannot promise how Xiaomi will treat any account or device.": ["No controlo las reglas de Xiaomi, así que no puedo prometer cómo tratará Xiaomi cualquier cuenta o dispositivo.", "Я не контролирую правила Xiaomi, поэтому не могу обещать, как Xiaomi поступит с аккаунтом или устройством.", "Não controlo as regras da Xiaomi, então não posso prometer como a Xiaomi tratará qualquer conta ou aparelho.", "Je ne contrôle pas les règles de Xiaomi, je ne peux donc pas promettre comment Xiaomi traitera un compte ou un appareil.", "Saya tidak mengendalikan aturan Xiaomi, jadi saya tidak bisa menjanjikan bagaimana Xiaomi memperlakukan akun atau perangkat mana pun.", "मैं Xiaomi के नियम नियंत्रित नहीं करता, इसलिए वादा नहीं कर सकता कि Xiaomi किसी अकाउंट या डिवाइस के साथ क्या करेगा।"],
  "How fast is the delivery?": ["¿Qué tan rápida es la entrega?", "Как быстро выполняется услуга?", "Qual a rapidez da entrega?", "Quelle est la rapidité de l'exécution ?", "Secepat apa pengerjaannya?", "डिलीवरी कितनी तेज़ है?"],
  "Instant unlock usually takes 15 to 25 minutes. Message me on Telegram or Email and I will confirm the time for your model before you pay.": ["El desbloqueo instantáneo suele tardar de 15 a 25 minutos. Escríbeme por Telegram o correo y confirmaré el tiempo para tu modelo antes de pagar.", "Мгновенная разблокировка обычно занимает 15–25 минут. Напишите мне в Telegram или на почту, и я подтвержу время для вашей модели до оплаты.", "O desbloqueio instantâneo costuma levar de 15 a 25 minutos. Fale comigo no Telegram ou por e-mail e confirmo o tempo para o seu modelo antes de pagar.", "Le déblocage instantané prend généralement 15 à 25 minutes. Écrivez-moi sur Telegram ou par e-mail et je confirmerai la durée pour votre modèle avant le paiement.", "Buka kunci instan biasanya memakan waktu 15 sampai 25 menit. Hubungi saya lewat Telegram atau email dan saya akan konfirmasi waktu untuk model Anda sebelum membayar.", "तुरंत अनलॉक में आमतौर पर 15 से 25 मिनट लगते हैं। मुझे Telegram या ईमेल पर मैसेज करें, मैं भुगतान से पहले आपके मॉडल का समय बता दूँगा।"],
  "Want to order or ask something?": ["¿Quieres pedir o preguntar algo?", "Хотите заказать или спросить?", "Quer pedir ou perguntar algo?", "Envie de commander ou de poser une question ?", "Ingin memesan atau bertanya?", "ऑर्डर करना है या कुछ पूछना है?"],
  "Message me on Telegram with your phone model and region. I reply from 6:30 AM to 8:30 PM Central European Time.": ["Escríbeme por Telegram con tu modelo de teléfono y región. Respondo de 6:30 a 20:30, hora de Europa Central.", "Напишите мне в Telegram с моделью телефона и регионом. Отвечаю с 6:30 до 20:30 по центральноевропейскому времени.", "Fale comigo no Telegram com o modelo do celular e a região. Respondo das 6:30 às 20:30, horário da Europa Central.", "Écrivez-moi sur Telegram avec le modèle de votre téléphone et votre région. Je réponds de 6h30 à 20h30, heure d'Europe centrale.", "Kirim pesan ke saya di Telegram dengan model ponsel dan wilayah Anda. Saya membalas pukul 06.30 sampai 20.30 Waktu Eropa Tengah.", "अपने फ़ोन का मॉडल और रीजन लिखकर मुझे Telegram पर मैसेज करें। मैं सुबह 6:30 से रात 8:30 (सेंट्रल यूरोपियन टाइम) तक जवाब देता हूँ।"],
  "Chat on Telegram": ["Chatear en Telegram", "Написать в Telegram", "Conversar no Telegram", "Discuter sur Telegram", "Chat di Telegram", "Telegram पर चैट करें"],
  "Join Telegram Group": ["Unirse al grupo de Telegram", "Вступить в группу Telegram", "Entrar no grupo do Telegram", "Rejoindre le groupe Telegram", "Gabung grup Telegram", "Telegram ग्रुप जॉइन करें"],
  "Group:": ["Grupo:", "Группа:", "Grupo:", "Groupe :", "Grup:", "ग्रुप:"],
  "Instant bootloader unlock, including supported Chinese variants. Back up your data first.": ["Desbloqueo instantáneo de bootloader, incluidas las variantes chinas compatibles. Haz una copia de tus datos primero.", "Мгновенная разблокировка загрузчика, включая поддерживаемые китайские версии. Сначала сохраните данные.", "Desbloqueio instantâneo de bootloader, incluindo variantes chinesas compatíveis. Faça backup dos dados primeiro.", "Déblocage instantané du bootloader, y compris les variantes chinoises compatibles. Sauvegardez d'abord vos données.", "Buka bootloader instan, termasuk varian China yang didukung. Cadangkan data Anda dulu.", "तुरंत बूटलोडर अनलॉक, समर्थित चाइनीज़ वर्शन सहित। पहले अपने डेटा का बैकअप लें।"],
  "Phone models": ["Modelos de teléfono", "Модели телефонов", "Modelos de celular", "Modèles de téléphone", "Model ponsel", "फ़ोन मॉडल"],
  "Support": ["Soporte", "Поддержка", "Suporte", "Assistance", "Dukungan", "सपोर्ट"],
  "Contact me": ["Contáctame", "Связаться со мной", "Fale comigo", "Me contacter", "Hubungi saya", "मुझसे संपर्क करें"],
  "MiUnlock. All rights reserved.": ["MiUnlock. Todos los derechos reservados.", "MiUnlock. Все права защищены.", "MiUnlock. Todos os direitos reservados.", "MiUnlock. Tous droits réservés.", "MiUnlock. Hak cipta dilindungi.", "MiUnlock. सर्वाधिकार सुरक्षित।"],
  "Not affiliated with Xiaomi Corp. All trademarks belong to their respective owners.": ["No está afiliado a Xiaomi Corp. Todas las marcas pertenecen a sus respectivos dueños.", "Не связан с Xiaomi Corp. Все товарные знаки принадлежат их владельцам.", "Sem afiliação com a Xiaomi Corp. Todas as marcas pertencem aos respectivos donos.", "Non affilié à Xiaomi Corp. Toutes les marques appartiennent à leurs propriétaires respectifs.", "Tidak berafiliasi dengan Xiaomi Corp. Semua merek dagang milik pemiliknya masing-masing.", "Xiaomi Corp. से कोई संबंध नहीं। सभी ट्रेडमार्क उनके मालिकों के हैं।"],
  "I use Google Analytics cookies to see how visitors use this site. Do you accept them?": ["Uso cookies de Google Analytics para ver cómo se usa este sitio. ¿Las aceptas?", "Я использую cookie Google Analytics, чтобы видеть, как посетители пользуются сайтом. Вы согласны?", "Uso cookies do Google Analytics para ver como os visitantes usam este site. Você aceita?", "J'utilise les cookies Google Analytics pour voir comment les visiteurs utilisent ce site. Les acceptez-vous ?", "Saya memakai cookie Google Analytics untuk melihat bagaimana pengunjung memakai situs ini. Apakah Anda setuju?", "मैं यह देखने के लिए Google Analytics कुकीज़ इस्तेमाल करता हूँ कि लोग साइट कैसे इस्तेमाल करते हैं। क्या आप स्वीकार करते हैं?"],
  "Decline": ["Rechazar", "Отклонить", "Recusar", "Refuser", "Tolak", "अस्वीकार करें"],
  "Accept": ["Aceptar", "Принять", "Aceitar", "Accepter", "Terima", "स्वीकार करें"],
  "Message me on Telegram": ["Escríbeme por Telegram", "Напишите мне в Telegram", "Fale comigo no Telegram", "Écrivez-moi sur Telegram", "Kirim pesan di Telegram", "मुझे Telegram पर मैसेज करें"],
  "Type your model manually": ["Escribe tu modelo manualmente", "Введите модель вручную", "Digite seu modelo manualmente", "Saisissez votre modèle manuellement", "Ketik model Anda secara manual", "अपना मॉडल खुद लिखें"],
  "Type your phone model": ["Escribe el modelo de tu teléfono", "Введите модель телефона", "Digite o modelo do seu celular", "Saisissez le modèle de votre téléphone", "Ketik model ponsel Anda", "अपने फ़ोन का मॉडल लिखें"],
  // Labels added with the 3D redesign
  "Bootloader locked": ["Bootloader bloqueado", "Загрузчик заблокирован", "Bootloader bloqueado", "Bootloader verrouillé", "Bootloader terkunci", "बूटलोडर लॉक है"],
  "Connecting": ["Conectando", "Подключение", "Conectando", "Connexion", "Menghubungkan", "कनेक्ट हो रहा है"],
  "Unlocking": ["Desbloqueando", "Разблокировка", "Desbloqueando", "Déblocage", "Membuka kunci", "अनलॉक हो रहा है"],
  "Unlocked": ["Desbloqueado", "Разблокирован", "Desbloqueado", "Débloqué", "Terbuka", "अनलॉक हो गया"],
  "Unlock stages": ["Etapas del desbloqueo", "Этапы разблокировки", "Etapas do desbloqueio", "Étapes du déblocage", "Tahap buka kunci", "अनलॉक के चरण"],
  "Drag the phone to spin it. Tap it to run the unlock.": ["Arrastra el teléfono para girarlo. Tócalo para ver el desbloqueo.", "Потяните телефон, чтобы повернуть. Нажмите, чтобы запустить разблокировку.", "Arraste o celular para girá-lo. Toque para ver o desbloqueio.", "Faites glisser le téléphone pour le tourner. Touchez-le pour lancer le déblocage.", "Seret ponsel untuk memutarnya. Ketuk untuk menjalankan buka kunci.", "फ़ोन को घुमाने के लिए खींचें। अनलॉक चलाने के लिए टैप करें।"],
  "Hover or drag any object.": ["Pasa el cursor o arrastra cualquier objeto.", "Наведите курсор или потяните любой объект.", "Passe o cursor ou arraste qualquer objeto.", "Survolez ou faites glisser un objet.", "Arahkan kursor atau seret objek mana pun.", "किसी भी ऑब्जेक्ट पर कर्सर रखें या उसे खींचें।"],
  "Open full screenshot": ["Abrir captura completa", "Открыть скриншот полностью", "Abrir captura completa", "Ouvrir la capture complète", "Buka tangkapan layar penuh", "पूरा स्क्रीनशॉट खोलें"],
  "Previous review": ["Reseña anterior", "Предыдущий отзыв", "Avaliação anterior", "Avis précédent", "Ulasan sebelumnya", "पिछला रिव्यू"],
  "Next review": ["Siguiente reseña", "Следующий отзыв", "Próxima avaliação", "Avis suivant", "Ulasan berikutnya", "अगला रिव्यू"],
};

const IDX = { es: 0, ru: 1, pt: 2, fr: 3, id: 4, hi: 5 };
const ATTRS = ["placeholder", "aria-label", "title"];

let lang = "en";
const textState = new WeakMap(); // node -> { orig, shown }
const attrState = new WeakMap(); // element -> { attr: { orig, shown } }

function tr(s) {
  if (lang === "en") return null;
  const e = D[s];
  return e ? e[IDX[lang]] : null;
}

function doText(node) {
  const cur = node.nodeValue;
  let st = textState.get(node);
  if (!st || st.shown !== cur) st = { orig: cur, shown: cur };
  const trimmed = st.orig.trim();
  let next = st.orig;
  const t = trimmed && tr(trimmed);
  if (t) {
    const lead = st.orig.match(/^\s*/)[0];
    const tail = st.orig.match(/\s*$/)[0];
    next = lead + t + tail;
  }
  if (node.nodeValue !== next) node.nodeValue = next;
  textState.set(node, { orig: st.orig, shown: next });
}

function doAttrs(el) {
  let map = attrState.get(el);
  for (const a of ATTRS) {
    if (!el.hasAttribute(a)) continue;
    const cur = el.getAttribute(a);
    if (!map) { map = {}; attrState.set(el, map); }
    let st = map[a];
    if (!st || st.shown !== cur) st = { orig: cur, shown: cur };
    const t = tr(st.orig.trim());
    const next = t || st.orig;
    if (cur !== next) el.setAttribute(a, next);
    map[a] = { orig: st.orig, shown: next };
  }
}

function walk(root) {
  if (!root) return;
  if (root.nodeType === 3) {
    if (root.parentElement && !/^(SCRIPT|STYLE)$/.test(root.parentElement.tagName)) doText(root);
    return;
  }
  if (root.nodeType !== 1) return;
  if (/^(SCRIPT|STYLE)$/.test(root.tagName)) return;
  doAttrs(root);
  const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
  let n;
  while ((n = tw.nextNode())) {
    if (n.nodeType === 3) {
      if (!/^(SCRIPT|STYLE)$/.test(n.parentElement.tagName)) doText(n);
    } else if (!/^(SCRIPT|STYLE)$/.test(n.tagName)) doAttrs(n);
  }
}

let queued = false;
const pending = new Set();
function flush() {
  queued = false;
  const items = [...pending];
  pending.clear();
  items.forEach(walk);
}
function queue(n) {
  pending.add(n);
  if (!queued) { queued = true; requestAnimationFrame(flush); }
}

// The English text, or its translation in the current language.
export function translate(s) {
  return tr(s) || s;
}

export function getLang() {
  return lang;
}

export function setLang(next, remember = true) {
  lang = LANGS.some((l) => l.code === next) ? next : "en";
  if (remember) {
    try { localStorage.setItem("lang", lang); } catch { /* storage blocked */ }
  }
  document.documentElement.lang = lang;
  walk(document.body);
  window.dispatchEvent(new Event("langchange"));
}

// Pick the visitor's own language from their browser settings
// (a visitor from Russia gets Russian, from Brazil gets Portuguese, and so on).
function detectLang() {
  const list = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language]) || [];
  for (const raw of list) {
    let c = String(raw || "").toLowerCase().split("-")[0];
    if (c === "in") c = "id";
    if (c === "en" || c === "hi") return "en"; // India sees English; Hindi stays in the menu
    if (LANGS.some((l) => l.code === c)) return c;
  }
  return "en";
}

export function initI18n() {
  let saved = null;
  try { saved = localStorage.getItem("lang"); } catch { /* storage blocked */ }
  const chosenByUser = !!saved;
  if (!saved) saved = detectLang();
  const start = () => {
    new MutationObserver((muts) => {
      if (lang === "en") return;
      for (const m of muts) {
        if (m.type === "characterData") queue(m.target);
        else m.addedNodes.forEach(queue);
        if (m.type === "attributes") queue(m.target);
      }
    }).observe(document.body, {
      childList: true, subtree: true, characterData: true,
      attributes: true, attributeFilter: ATTRS,
    });
    if (saved !== "en") setLang(saved, chosenByUser);
    else lang = "en";
  };
  // wait until the page has finished loading so hydration is not disturbed
  if (document.readyState === "complete") setTimeout(start, 800);
  else window.addEventListener("load", () => setTimeout(start, 800));
}
