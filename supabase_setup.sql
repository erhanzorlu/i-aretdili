-- ================================================================
-- TÜRK İŞARET DİLİ (TİD) DEFTERİ - SUPABASE VERİTABANI KURULUMU
-- YENİ KURS: 1. HAFTA (Kişi ve Soru Zamirleri)
-- ================================================================

-- 1. TABLOLARI OLUŞTUR
CREATE TABLE IF NOT EXISTS public.categories (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    color TEXT NOT NULL,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE DEFAULT NULL,
    created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE TABLE IF NOT EXISTS public.words (
    id TEXT PRIMARY KEY,
    word TEXT NOT NULL,
    category TEXT REFERENCES public.categories(id) ON DELETE SET NULL,
    week INT DEFAULT 1,
    yt_url TEXT DEFAULT '',
    notes TEXT DEFAULT '',
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE DEFAULT NULL,
    created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE TABLE IF NOT EXISTS public.user_word_progress (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    word_id TEXT REFERENCES public.words(id) ON DELETE CASCADE NOT NULL,
    click_count INT DEFAULT 0,
    status TEXT DEFAULT 'learning',
    updated_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL,
    UNIQUE(user_id, word_id)
);

-- 2. ROW LEVEL SECURITY (RLS) AKTİF ET
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.words ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_word_progress ENABLE ROW LEVEL SECURITY;

-- 3. GÜVENLİK POLİTİKALARI (POLICIES)
DROP POLICY IF EXISTS "Categories Okuma" ON public.categories;
CREATE POLICY "Categories Okuma" ON public.categories FOR SELECT USING (true);

DROP POLICY IF EXISTS "Categories Ekleme" ON public.categories;
CREATE POLICY "Categories Ekleme" ON public.categories FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Categories Güncelleme" ON public.categories;
CREATE POLICY "Categories Güncelleme" ON public.categories FOR UPDATE USING (true);

DROP POLICY IF EXISTS "Categories Silme" ON public.categories;
CREATE POLICY "Categories Silme" ON public.categories FOR DELETE USING (true);

DROP POLICY IF EXISTS "Words Okuma" ON public.words;
CREATE POLICY "Words Okuma" ON public.words FOR SELECT USING (true);

DROP POLICY IF EXISTS "Words Ekleme" ON public.words;
CREATE POLICY "Words Ekleme" ON public.words FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Words Güncelleme" ON public.words;
CREATE POLICY "Words Güncelleme" ON public.words FOR UPDATE USING (true);

DROP POLICY IF EXISTS "Words Silme" ON public.words;
CREATE POLICY "Words Silme" ON public.words FOR DELETE USING (true);

DROP POLICY IF EXISTS "Progress Okuma" ON public.user_word_progress;
CREATE POLICY "Progress Okuma" ON public.user_word_progress FOR SELECT USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Progress Ekleme" ON public.user_word_progress;
CREATE POLICY "Progress Ekleme" ON public.user_word_progress FOR INSERT WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Progress Güncelleme" ON public.user_word_progress;
CREATE POLICY "Progress Güncelleme" ON public.user_word_progress FOR UPDATE USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Progress Silme" ON public.user_word_progress;
CREATE POLICY "Progress Silme" ON public.user_word_progress FOR DELETE USING (auth.uid() = user_id);

-- 4. HAZIR KATEGORİLERİ EKLE (user_id = NULL -> Genel Kategori)
INSERT INTO public.categories (id, name, color, user_id)
VALUES
  ('kisi_ve_soru_zamirleri', 'Kişi ve Soru Zamirleri', '#2563eb', NULL),
  ('gunluk_terimler', 'Günlük Terimler', '#0891b2', NULL),
  ('ozel_gunler', 'Özel Günler', '#9333ea', NULL),
  ('aile', 'Aile', '#be185d', NULL),
  ('akraba', 'Akraba', '#8b5cf6', NULL),
  ('cevre', 'Çevre', '#059669', NULL),
  ('zaman_kavramlari', 'Zaman Kavramları', '#0ea5e9', NULL),
  ('gunler', 'Günler', '#475569', NULL),
  ('aylar', 'Aylar', '#0284c7', NULL),
  ('mevsimler', 'Mevsimler', '#ca8a04', NULL)
ON CONFLICT (id) DO UPDATE SET 
  name = EXCLUDED.name, 
  color = EXCLUDED.color;

-- 5. HAZIR 90 KELİMEYİ EKLE (1. ve 2. Hafta)
INSERT INTO public.words (id, word, category, week, yt_url, notes, user_id)
VALUES
  ('w-101', 'Ben', 'kisi_ve_soru_zamirleri', 1, '', '', NULL),
  ('w-102', 'Sen', 'kisi_ve_soru_zamirleri', 1, '', '', NULL),
  ('w-103', 'O', 'kisi_ve_soru_zamirleri', 1, '', '', NULL),
  ('w-104', 'Biz', 'kisi_ve_soru_zamirleri', 1, '', '', NULL),
  ('w-105', 'Siz', 'kisi_ve_soru_zamirleri', 1, '', '', NULL),
  ('w-106', 'Onlar', 'kisi_ve_soru_zamirleri', 1, '', '', NULL),
  ('w-107', 'Benim', 'kisi_ve_soru_zamirleri', 1, '', '', NULL),
  ('w-108', 'Senin', 'kisi_ve_soru_zamirleri', 1, '', '', NULL),
  ('w-109', 'Onun', 'kisi_ve_soru_zamirleri', 1, '', '', NULL),
  ('w-110', 'Bizim', 'kisi_ve_soru_zamirleri', 1, '', '', NULL),
  ('w-111', 'Sizin', 'kisi_ve_soru_zamirleri', 1, '', '', NULL),
  ('w-112', 'Onların', 'kisi_ve_soru_zamirleri', 1, '', '', NULL),
  ('w-113', 'Ne', 'kisi_ve_soru_zamirleri', 1, '', '', NULL),
  ('w-114', 'Nasıl', 'kisi_ve_soru_zamirleri', 1, '', '', NULL),
  ('w-115', '(Neden) - Niçin - Sebep', 'kisi_ve_soru_zamirleri', 1, '', '', NULL),
  ('w-116', 'Nerede', 'kisi_ve_soru_zamirleri', 1, '', '', NULL),
  ('w-117', 'Ne zaman', 'kisi_ve_soru_zamirleri', 1, '', '', NULL),
  ('w-118', 'Kim', 'kisi_ve_soru_zamirleri', 1, '', '', NULL),
  ('w-119', 'Kaç (Adet, miktar)', 'kisi_ve_soru_zamirleri', 1, '', '', NULL),
  ('w-120', 'Hangi', 'kisi_ve_soru_zamirleri', 1, '', '', NULL),
  ('w-121', 'Kadar', 'kisi_ve_soru_zamirleri', 1, '', '', NULL),
  ('w-122', 'Ne kadar', 'kisi_ve_soru_zamirleri', 1, '', '', NULL),
  ('w-123', 'Çok - Daha', 'kisi_ve_soru_zamirleri', 1, '', '', NULL),
  ('w-124', 'Güzel - İyi - (Nasılsın)', 'kisi_ve_soru_zamirleri', 1, '', '', NULL),
  ('w-125', 'Var - Yok', 'kisi_ve_soru_zamirleri', 1, '', '', NULL),
  ('w-126', 'Anlamak', 'kisi_ve_soru_zamirleri', 1, '', '', NULL),
  ('w-127', 'Anlamamak', 'kisi_ve_soru_zamirleri', 1, '', '', NULL),
  ('w-128', 'İstemek - İstememek', 'kisi_ve_soru_zamirleri', 1, '', '', NULL),
  ('w-129', 'Bilmek - Bilmemek', 'kisi_ve_soru_zamirleri', 1, '', '', NULL),
  ('w-130', 'Olur - Olmaz', 'kisi_ve_soru_zamirleri', 1, '', '', NULL),
  ('w-131', 'Evet - Hayır', 'kisi_ve_soru_zamirleri', 1, '', '', NULL),
  ('w-132', 'Yardım', 'kisi_ve_soru_zamirleri', 1, '', '', NULL),
  ('w-133', 'İşaret dili', 'kisi_ve_soru_zamirleri', 1, '', '', NULL),
  ('w-134', 'İşitme engelli', 'kisi_ve_soru_zamirleri', 1, '', '', NULL),
  ('w-135', 'Yapmak', 'kisi_ve_soru_zamirleri', 1, '', '', NULL),
  ('w-136', 'Etmek', 'kisi_ve_soru_zamirleri', 1, '', '', NULL),
  ('w-201', 'Hoş geldin', 'gunluk_terimler', 2, '', '', NULL),
  ('w-202', 'Hoş bulduk', 'gunluk_terimler', 2, '', '', NULL),
  ('w-203', 'Günaydın', 'gunluk_terimler', 2, '', '', NULL),
  ('w-204', 'Geçmiş olsun', 'gunluk_terimler', 2, '', '', NULL),
  ('w-205', 'Hayırlı olsun', 'gunluk_terimler', 2, '', '', NULL),
  ('w-206', 'Hayır olsun', 'gunluk_terimler', 2, '', '', NULL),
  ('w-207', 'Gözün aydın', 'gunluk_terimler', 2, '', '', NULL),
  ('w-208', 'Hayırlı işler', 'gunluk_terimler', 2, '', '', NULL),
  ('w-209', 'Sağol', 'gunluk_terimler', 2, '', '', NULL),
  ('w-210', 'Teşekkür ederim', 'gunluk_terimler', 2, '', '', NULL),
  ('w-211', 'Afiyet olsun', 'gunluk_terimler', 2, '', '', NULL),
  ('w-212', 'Sağlık olsun', 'gunluk_terimler', 2, '', '', NULL),
  ('w-213', 'Yardım istemek', 'gunluk_terimler', 2, '', '', NULL),
  ('w-214', 'Kafaya takmak', 'gunluk_terimler', 2, '', '', NULL),
  ('w-215', 'Eline sağlık', 'gunluk_terimler', 2, '', '', NULL),
  ('w-216', 'Başın sağolsun', 'gunluk_terimler', 2, '', '', NULL),
  ('w-217', 'Özür dilerim', 'gunluk_terimler', 2, '', '', NULL),
  ('w-218', 'Lütfen - Rica', 'gunluk_terimler', 2, '', '', NULL),
  ('w-219', 'Allah razı olsun', 'gunluk_terimler', 2, '', '', NULL),
  ('w-220', 'Allah rızası için', 'gunluk_terimler', 2, '', '', NULL),
  ('w-221', 'Allah''a emanet ol', 'gunluk_terimler', 2, '', '', NULL),
  ('w-222', 'Allah korusun', 'gunluk_terimler', 2, '', '', NULL),
  ('w-223', 'Allah versin', 'gunluk_terimler', 2, '', '', NULL),
  ('w-224', 'İyi günler', 'gunluk_terimler', 2, '', '', NULL),
  ('w-225', 'Başarılar', 'gunluk_terimler', 2, '', '', NULL),
  ('w-226', 'Dikkat et', 'gunluk_terimler', 2, '', '', NULL),
  ('w-227', 'Önemli değil', 'gunluk_terimler', 2, '', '', NULL),
  ('w-228', 'İyi akşamlar', 'gunluk_terimler', 2, '', '', NULL),
  ('w-229', 'İyi geceler', 'gunluk_terimler', 2, '', '', NULL),
  ('w-230', 'İyi uykular', 'gunluk_terimler', 2, '', '', NULL),
  ('w-231', 'İyi yolculuklar', 'gunluk_terimler', 2, '', '', NULL),
  ('w-232', 'İyi çalışmalar', 'gunluk_terimler', 2, '', '', NULL),
  ('w-233', 'İyi dersler', 'gunluk_terimler', 2, '', '', NULL),
  ('w-234', 'İyi tatiller', 'gunluk_terimler', 2, '', '', NULL),
  ('w-235', 'İyi eğlenceler', 'gunluk_terimler', 2, '', '', NULL),
  ('w-236', 'Nasılsın', 'gunluk_terimler', 2, '', '', NULL),
  ('w-237', 'Kendine iyi bak', 'gunluk_terimler', 2, '', '', NULL),
  ('w-238', 'Görüşürüz', 'gunluk_terimler', 2, '', '', NULL),
  ('w-239', 'Kolay gelsin', 'gunluk_terimler', 2, '', '', NULL),
  ('w-240', 'Kutlu olsun', 'gunluk_terimler', 2, '', '', NULL),
  ('w-241', 'Tebrik ederim', 'gunluk_terimler', 2, '', '', NULL),
  ('w-242', 'Anneler günü', 'ozel_gunler', 2, '', '', NULL),
  ('w-243', 'Babalar günü', 'ozel_gunler', 2, '', '', NULL),
  ('w-244', 'Kadınlar günü', 'ozel_gunler', 2, '', '', NULL),
  ('w-245', 'Sevgililer günü', 'ozel_gunler', 2, '', '', NULL),
  ('w-246', 'Doğum günü', 'ozel_gunler', 2, '', '', NULL),
  ('w-247', 'Öğretmenler günü', 'ozel_gunler', 2, '', '', NULL),
  ('w-248', 'Evlilik günü', 'ozel_gunler', 2, '', '', NULL),
  ('w-249', 'Yılbaşı', 'ozel_gunler', 2, '', '', NULL),
  ('w-250', 'Ramazan bayramı', 'ozel_gunler', 2, '', '', NULL),
  ('w-251', 'Kurban bayramı', 'ozel_gunler', 2, '', '', NULL),
  ('w-252', 'Milli bayram', 'ozel_gunler', 2, '', '', NULL),
  ('w-253', 'Resmi bayram', 'ozel_gunler', 2, '', '', NULL),
  ('w-254', 'Dini bayram', 'ozel_gunler', 2, '', '', NULL),
  ('w-301', 'Anne', 'aile', 3, '', '', NULL),
  ('w-302', 'Baba', 'aile', 3, '', '', NULL),
  ('w-303', 'Kız', 'aile', 3, '', '', NULL),
  ('w-304', 'Erkek', 'aile', 3, '', '', NULL),
  ('w-305', 'Kardeş', 'aile', 3, '', '', NULL),
  ('w-306', 'Kız kardeş', 'aile', 3, '', '', NULL),
  ('w-307', 'Erkek kardeş', 'aile', 3, '', '', NULL),
  ('w-308', 'Bebek', 'aile', 3, '', '', NULL),
  ('w-309', 'Çocuk', 'aile', 3, '', '', NULL),
  ('w-310', 'Abla', 'aile', 3, '', '', NULL),
  ('w-311', 'Abi', 'aile', 3, '', '', NULL),
  ('w-312', 'Adam', 'aile', 3, '', '', NULL),
  ('w-313', 'Dede (Yaşlı)', 'akraba', 3, '', '', NULL),
  ('w-314', 'Nine', 'akraba', 3, '', '', NULL),
  ('w-315', 'Gelin', 'akraba', 3, '', '', NULL),
  ('w-316', 'Damat', 'akraba', 3, '', '', NULL),
  ('w-317', 'Amca', 'akraba', 3, '', '', NULL),
  ('w-318', 'Hala', 'akraba', 3, '', '', NULL),
  ('w-319', 'Dayı', 'akraba', 3, '', '', NULL),
  ('w-320', 'Teyze', 'akraba', 3, '', '', NULL),
  ('w-321', 'Enişte', 'akraba', 3, '', '', NULL),
  ('w-322', 'Bacanak', 'akraba', 3, '', '', NULL),
  ('w-323', 'Görümce', 'akraba', 3, '', '', NULL),
  ('w-324', 'Yenge', 'akraba', 3, '', '', NULL),
  ('w-325', 'Kayınvalide', 'akraba', 3, '', '', NULL),
  ('w-326', 'Kayınpeder', 'akraba', 3, '', '', NULL),
  ('w-327', 'Kuzen', 'akraba', 3, '', '', NULL),
  ('w-328', 'Yeğen', 'akraba', 3, '', '', NULL),
  ('w-329', 'Torun', 'akraba', 3, '', '', NULL),
  ('w-330', 'Elti', 'akraba', 3, '', '', NULL),
  ('w-331', 'Komşu (Ev)', 'cevre', 3, '', '', NULL),
  ('w-332', 'Arkadaş', 'cevre', 3, '', '', NULL),
  ('w-333', 'Dost', 'cevre', 3, '', '', NULL),
  ('w-334', 'Millet', 'cevre', 3, '', '', NULL),
  ('w-335', 'Memleket', 'cevre', 3, '', '', NULL),
  ('w-336', 'Sözlü', 'cevre', 3, '', '', NULL),
  ('w-337', 'Nişanlı', 'cevre', 3, '', '', NULL),
  ('w-338', 'Evli - Eş', 'cevre', 3, '', '', NULL),
  ('w-339', 'Kına gecesi', 'cevre', 3, '', '', NULL),
  ('w-340', 'Düğün', 'cevre', 3, '', '', NULL),
  ('w-341', 'Nikah', 'cevre', 3, '', '', NULL),
  ('w-342', 'Süt kardeş', 'cevre', 3, '', '', NULL),
  ('w-343', 'Bekar', 'cevre', 3, '', '', NULL),
  ('w-344', 'Boşanmak', 'cevre', 3, '', '', NULL),
  ('w-345', 'Sünnet düğünü', 'cevre', 3, '', '', NULL),
  ('w-346', 'Sevgili', 'cevre', 3, '', '', NULL),
  ('w-347', 'Beraber', 'cevre', 3, '', '', NULL),
  ('w-348', 'Öz', 'cevre', 3, '', '', NULL),
  ('w-349', 'Üvey', 'cevre', 3, '', '', NULL),
  ('w-350', 'Misafir', 'cevre', 3, '', '', NULL),
  ('w-401', 'Gün', 'zaman_kavramlari', 4, '', '', NULL),
  ('w-402', 'Bugün', 'zaman_kavramlari', 4, '', '', NULL),
  ('w-403', 'Dün', 'zaman_kavramlari', 4, '', '', NULL),
  ('w-404', 'Yarın', 'zaman_kavramlari', 4, '', '', NULL),
  ('w-405', 'Her gün', 'zaman_kavramlari', 4, '', '', NULL),
  ('w-406', 'Hafta', 'zaman_kavramlari', 4, '', '', NULL),
  ('w-407', 'Hafta içi', 'zaman_kavramlari', 4, '', '', NULL),
  ('w-408', 'Hafta sonu', 'zaman_kavramlari', 4, '', '', NULL),
  ('w-409', 'Erken', 'zaman_kavramlari', 4, '', '', NULL),
  ('w-410', 'Geç', 'zaman_kavramlari', 4, '', '', NULL),
  ('w-411', 'Önce', 'zaman_kavramlari', 4, '', '', NULL),
  ('w-412', 'Sonra', 'zaman_kavramlari', 4, '', '', NULL),
  ('w-413', 'Saat (Bulmak)', 'zaman_kavramlari', 4, '', '', NULL),
  ('w-414', 'Saniye', 'zaman_kavramlari', 4, '', '', NULL),
  ('w-415', 'Dakika', 'zaman_kavramlari', 4, '', '', NULL),
  ('w-416', 'Zaman', 'zaman_kavramlari', 4, '', '', NULL),
  ('w-417', 'Ay', 'zaman_kavramlari', 4, '', '', NULL),
  ('w-418', 'Yıl - Sene', 'zaman_kavramlari', 4, '', '', NULL),
  ('w-419', 'Hemen - Şimdi', 'zaman_kavramlari', 4, '', '', NULL),
  ('w-420', 'Tarih', 'zaman_kavramlari', 4, '', '', NULL),
  ('w-421', 'Takvim', 'zaman_kavramlari', 4, '', '', NULL),
  ('w-422', 'Sabah', 'zaman_kavramlari', 4, '', '', NULL),
  ('w-423', 'Öğlen', 'zaman_kavramlari', 4, '', '', NULL),
  ('w-424', 'Akşam', 'zaman_kavramlari', 4, '', '', NULL),
  ('w-425', 'Gece', 'zaman_kavramlari', 4, '', '', NULL),
  ('w-426', 'Gündüz', 'zaman_kavramlari', 4, '', '', NULL),
  ('w-427', 'İkindi', 'zaman_kavramlari', 4, '', '', NULL),
  ('w-428', 'Günlük', 'zaman_kavramlari', 4, '', '', NULL),
  ('w-429', 'Pazartesi', 'gunler', 4, '', '', NULL),
  ('w-430', 'Salı', 'gunler', 4, '', '', NULL),
  ('w-431', 'Çarşamba', 'gunler', 4, '', '', NULL),
  ('w-432', 'Perşembe', 'gunler', 4, '', '', NULL),
  ('w-433', 'Cuma', 'gunler', 4, '', '', NULL),
  ('w-434', 'Cumartesi', 'gunler', 4, '', '', NULL),
  ('w-435', 'Pazar', 'gunler', 4, '', '', NULL),
  ('w-436', 'Ocak', 'aylar', 4, '', '', NULL),
  ('w-437', 'Şubat', 'aylar', 4, '', '', NULL),
  ('w-438', 'Mart', 'aylar', 4, '', '', NULL),
  ('w-439', 'Nisan', 'aylar', 4, '', '', NULL),
  ('w-440', 'Mayıs', 'aylar', 4, '', '', NULL),
  ('w-441', 'Haziran', 'aylar', 4, '', '', NULL),
  ('w-442', 'Temmuz', 'aylar', 4, '', '', NULL),
  ('w-443', 'Ağustos', 'aylar', 4, '', '', NULL),
  ('w-444', 'Eylül', 'aylar', 4, '', '', NULL),
  ('w-445', 'Ekim', 'aylar', 4, '', '', NULL),
  ('w-446', 'Kasım', 'aylar', 4, '', '', NULL),
  ('w-447', 'Aralık', 'aylar', 4, '', '', NULL),
  ('w-448', 'İlkbahar', 'mevsimler', 4, '', '', NULL),
  ('w-449', 'Yaz', 'mevsimler', 4, '', '', NULL),
  ('w-450', 'Sonbahar', 'mevsimler', 4, '', '', NULL),
  ('w-451', 'Kış', 'mevsimler', 4, '', '', NULL)
ON CONFLICT (id) DO UPDATE SET 
  word = EXCLUDED.word, 
  category = EXCLUDED.category, 
  week = EXCLUDED.week, 
  yt_url = EXCLUDED.yt_url, 
  notes = EXCLUDED.notes;

-- BİTTİ!
