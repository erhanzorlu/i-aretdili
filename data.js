// ==========================================================================
// Türk İşaret Dili (TİD) Veritabanı - YENİ KURS
// 1. Hafta: Kişi ve Soru Zamirleri
// ==========================================================================

export const initialCategories = [
  { id: 'kisi_ve_soru_zamirleri', name: 'Kişi ve Soru Zamirleri', color: '#2563eb' },
  { id: 'gunluk_terimler', name: 'Günlük Terimler', color: '#0891b2' },
  { id: 'ozel_gunler', name: 'Özel Günler', color: '#9333ea' },
  { id: 'aile', name: 'Aile', color: '#be185d' },
  { id: 'akraba', name: 'Akraba', color: '#8b5cf6' },
  { id: 'cevre', name: 'Çevre', color: '#059669' },
  { id: 'zaman_kavramlari', name: 'Zaman Kavramları', color: '#0ea5e9' },
  { id: 'gunler', name: 'Günler', color: '#475569' },
  { id: 'aylar', name: 'Aylar', color: '#0284c7' },
  { id: 'mevsimler', name: 'Mevsimler', color: '#ca8a04' }
];

export const initialWords = [
  // ==========================================
  // 1. HAFTA: KİŞİ VE SORU ZAMİRLERİ (36 Kelime)
  // ==========================================
  { id: 'w-101', word: 'Ben', category: 'kisi_ve_soru_zamirleri', week: 1, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-102', word: 'Sen', category: 'kisi_ve_soru_zamirleri', week: 1, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-103', word: 'O', category: 'kisi_ve_soru_zamirleri', week: 1, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-104', word: 'Biz', category: 'kisi_ve_soru_zamirleri', week: 1, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-105', word: 'Siz', category: 'kisi_ve_soru_zamirleri', week: 1, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-106', word: 'Onlar', category: 'kisi_ve_soru_zamirleri', week: 1, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-107', word: 'Benim', category: 'kisi_ve_soru_zamirleri', week: 1, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-108', word: 'Senin', category: 'kisi_ve_soru_zamirleri', week: 1, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-109', word: 'Onun', category: 'kisi_ve_soru_zamirleri', week: 1, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-110', word: 'Bizim', category: 'kisi_ve_soru_zamirleri', week: 1, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-111', word: 'Sizin', category: 'kisi_ve_soru_zamirleri', week: 1, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-112', word: 'Onların', category: 'kisi_ve_soru_zamirleri', week: 1, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-113', word: 'Ne', category: 'kisi_ve_soru_zamirleri', week: 1, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-114', word: 'Nasıl', category: 'kisi_ve_soru_zamirleri', week: 1, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-115', word: '(Neden) - Niçin - Sebep', category: 'kisi_ve_soru_zamirleri', week: 1, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-116', word: 'Nerede', category: 'kisi_ve_soru_zamirleri', week: 1, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-117', word: 'Ne zaman', category: 'kisi_ve_soru_zamirleri', week: 1, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-118', word: 'Kim', category: 'kisi_ve_soru_zamirleri', week: 1, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-119', word: 'Kaç (Adet, miktar)', category: 'kisi_ve_soru_zamirleri', week: 1, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-120', word: 'Hangi', category: 'kisi_ve_soru_zamirleri', week: 1, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-121', word: 'Kadar', category: 'kisi_ve_soru_zamirleri', week: 1, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-122', word: 'Ne kadar', category: 'kisi_ve_soru_zamirleri', week: 1, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-123', word: 'Çok - Daha', category: 'kisi_ve_soru_zamirleri', week: 1, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-124', word: 'Güzel - İyi - (Nasılsın)', category: 'kisi_ve_soru_zamirleri', week: 1, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-125', word: 'Var - Yok', category: 'kisi_ve_soru_zamirleri', week: 1, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-126', word: 'Anlamak', category: 'kisi_ve_soru_zamirleri', week: 1, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-127', word: 'Anlamamak', category: 'kisi_ve_soru_zamirleri', week: 1, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-128', word: 'İstemek - İstememek', category: 'kisi_ve_soru_zamirleri', week: 1, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-129', word: 'Bilmek - Bilmemek', category: 'kisi_ve_soru_zamirleri', week: 1, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-130', word: 'Olur - Olmaz', category: 'kisi_ve_soru_zamirleri', week: 1, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-131', word: 'Evet - Hayır', category: 'kisi_ve_soru_zamirleri', week: 1, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-132', word: 'Yardım', category: 'kisi_ve_soru_zamirleri', week: 1, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-133', word: 'İşaret dili', category: 'kisi_ve_soru_zamirleri', week: 1, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-134', word: 'İşitme engelli', category: 'kisi_ve_soru_zamirleri', week: 1, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-135', word: 'Yapmak', category: 'kisi_ve_soru_zamirleri', week: 1, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-136', word: 'Etmek', category: 'kisi_ve_soru_zamirleri', week: 1, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },

  // ==========================================
  // 2. HAFTA: GÜNLÜK TERİMLER (41 Kelime)
  // ==========================================
  { id: 'w-201', word: 'Hoş geldin', category: 'gunluk_terimler', week: 2, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-202', word: 'Hoş bulduk', category: 'gunluk_terimler', week: 2, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-203', word: 'Günaydın', category: 'gunluk_terimler', week: 2, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-204', word: 'Geçmiş olsun', category: 'gunluk_terimler', week: 2, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-205', word: 'Hayırlı olsun', category: 'gunluk_terimler', week: 2, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-206', word: 'Hayır olsun', category: 'gunluk_terimler', week: 2, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-207', word: 'Gözün aydın', category: 'gunluk_terimler', week: 2, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-208', word: 'Hayırlı işler', category: 'gunluk_terimler', week: 2, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-209', word: 'Sağol', category: 'gunluk_terimler', week: 2, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-210', word: 'Teşekkür ederim', category: 'gunluk_terimler', week: 2, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-211', word: 'Afiyet olsun', category: 'gunluk_terimler', week: 2, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-212', word: 'Sağlık olsun', category: 'gunluk_terimler', week: 2, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-213', word: 'Yardım istemek', category: 'gunluk_terimler', week: 2, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-214', word: 'Kafaya takmak', category: 'gunluk_terimler', week: 2, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-215', word: 'Eline sağlık', category: 'gunluk_terimler', week: 2, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-216', word: 'Başın sağolsun', category: 'gunluk_terimler', week: 2, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-217', word: 'Özür dilerim', category: 'gunluk_terimler', week: 2, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-218', word: 'Lütfen - Rica', category: 'gunluk_terimler', week: 2, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-219', word: 'Allah razı olsun', category: 'gunluk_terimler', week: 2, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-220', word: 'Allah rızası için', category: 'gunluk_terimler', week: 2, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-221', word: 'Allah\'a emanet ol', category: 'gunluk_terimler', week: 2, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-222', word: 'Allah korusun', category: 'gunluk_terimler', week: 2, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-223', word: 'Allah versin', category: 'gunluk_terimler', week: 2, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-224', word: 'İyi günler', category: 'gunluk_terimler', week: 2, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-225', word: 'Başarılar', category: 'gunluk_terimler', week: 2, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-226', word: 'Dikkat et', category: 'gunluk_terimler', week: 2, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-227', word: 'Önemli değil', category: 'gunluk_terimler', week: 2, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-228', word: 'İyi akşamlar', category: 'gunluk_terimler', week: 2, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-229', word: 'İyi geceler', category: 'gunluk_terimler', week: 2, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-230', word: 'İyi uykular', category: 'gunluk_terimler', week: 2, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-231', word: 'İyi yolculuklar', category: 'gunluk_terimler', week: 2, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-232', word: 'İyi çalışmalar', category: 'gunluk_terimler', week: 2, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-233', word: 'İyi dersler', category: 'gunluk_terimler', week: 2, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-234', word: 'İyi tatiller', category: 'gunluk_terimler', week: 2, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-235', word: 'İyi eğlenceler', category: 'gunluk_terimler', week: 2, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-236', word: 'Nasılsın', category: 'gunluk_terimler', week: 2, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-237', word: 'Kendine iyi bak', category: 'gunluk_terimler', week: 2, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-238', word: 'Görüşürüz', category: 'gunluk_terimler', week: 2, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-239', word: 'Kolay gelsin', category: 'gunluk_terimler', week: 2, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-240', word: 'Kutlu olsun', category: 'gunluk_terimler', week: 2, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-241', word: 'Tebrik ederim', category: 'gunluk_terimler', week: 2, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },

  // ==========================================
  // 2. HAFTA: ÖZEL GÜNLER (13 Kelime)
  // ==========================================
  { id: 'w-242', word: 'Anneler günü', category: 'ozel_gunler', week: 2, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-243', word: 'Babalar günü', category: 'ozel_gunler', week: 2, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-244', word: 'Kadınlar günü', category: 'ozel_gunler', week: 2, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-245', word: 'Sevgililer günü', category: 'ozel_gunler', week: 2, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-246', word: 'Doğum günü', category: 'ozel_gunler', week: 2, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-247', word: 'Öğretmenler günü', category: 'ozel_gunler', week: 2, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-248', word: 'Evlilik günü', category: 'ozel_gunler', week: 2, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-249', word: 'Yılbaşı', category: 'ozel_gunler', week: 2, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-250', word: 'Ramazan bayramı', category: 'ozel_gunler', week: 2, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-251', word: 'Kurban bayramı', category: 'ozel_gunler', week: 2, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-252', word: 'Milli bayram', category: 'ozel_gunler', week: 2, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-253', word: 'Resmi bayram', category: 'ozel_gunler', week: 2, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-254', word: 'Dini bayram', category: 'ozel_gunler', week: 2, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },

  // ==========================================
  // 3. HAFTA: AİLE (12 Kelime)
  // ==========================================
  { id: 'w-301', word: 'Anne', category: 'aile', week: 3, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-302', word: 'Baba', category: 'aile', week: 3, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-303', word: 'Kız', category: 'aile', week: 3, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-304', word: 'Erkek', category: 'aile', week: 3, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-305', word: 'Kardeş', category: 'aile', week: 3, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-306', word: 'Kız kardeş', category: 'aile', week: 3, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-307', word: 'Erkek kardeş', category: 'aile', week: 3, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-308', word: 'Bebek', category: 'aile', week: 3, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-309', word: 'Çocuk', category: 'aile', week: 3, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-310', word: 'Abla', category: 'aile', week: 3, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-311', word: 'Abi', category: 'aile', week: 3, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-312', word: 'Adam', category: 'aile', week: 3, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },

  // ==========================================
  // 3. HAFTA: AKRABA (18 Kelime)
  // ==========================================
  { id: 'w-313', word: 'Dede (Yaşlı)', category: 'akraba', week: 3, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-314', word: 'Nine', category: 'akraba', week: 3, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-315', word: 'Gelin', category: 'akraba', week: 3, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-316', word: 'Damat', category: 'akraba', week: 3, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-317', word: 'Amca', category: 'akraba', week: 3, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-318', word: 'Hala', category: 'akraba', week: 3, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-319', word: 'Dayı', category: 'akraba', week: 3, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-320', word: 'Teyze', category: 'akraba', week: 3, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-321', word: 'Enişte', category: 'akraba', week: 3, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-322', word: 'Bacanak', category: 'akraba', week: 3, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-323', word: 'Görümce', category: 'akraba', week: 3, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-324', word: 'Yenge', category: 'akraba', week: 3, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-325', word: 'Kayınvalide', category: 'akraba', week: 3, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-326', word: 'Kayınpeder', category: 'akraba', week: 3, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-327', word: 'Kuzen', category: 'akraba', week: 3, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-328', word: 'Yeğen', category: 'akraba', week: 3, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-329', word: 'Torun', category: 'akraba', week: 3, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-330', word: 'Elti', category: 'akraba', week: 3, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },

  // ==========================================
  // 3. HAFTA: ÇEVRE (20 Kelime)
  // ==========================================
  { id: 'w-331', word: 'Komşu (Ev)', category: 'cevre', week: 3, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-332', word: 'Arkadaş', category: 'cevre', week: 3, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-333', word: 'Dost', category: 'cevre', week: 3, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-334', word: 'Millet', category: 'cevre', week: 3, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-335', word: 'Memleket', category: 'cevre', week: 3, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-336', word: 'Sözlü', category: 'cevre', week: 3, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-337', word: 'Nişanlı', category: 'cevre', week: 3, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-338', word: 'Evli - Eş', category: 'cevre', week: 3, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-339', word: 'Kına gecesi', category: 'cevre', week: 3, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-340', word: 'Düğün', category: 'cevre', week: 3, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-341', word: 'Nikah', category: 'cevre', week: 3, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-342', word: 'Süt kardeş', category: 'cevre', week: 3, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-343', word: 'Bekar', category: 'cevre', week: 3, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-344', word: 'Boşanmak', category: 'cevre', week: 3, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-345', word: 'Sünnet düğünü', category: 'cevre', week: 3, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-346', word: 'Sevgili', category: 'cevre', week: 3, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-347', word: 'Beraber', category: 'cevre', week: 3, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-348', word: 'Öz', category: 'cevre', week: 3, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-349', word: 'Üvey', category: 'cevre', week: 3, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-350', word: 'Misafir', category: 'cevre', week: 3, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },

  // ==========================================
  // 4. HAFTA: ZAMAN KAVRAMLARI (28 Kelime)
  // ==========================================
  { id: 'w-401', word: 'Gün', category: 'zaman_kavramlari', week: 4, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-402', word: 'Bugün', category: 'zaman_kavramlari', week: 4, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-403', word: 'Dün', category: 'zaman_kavramlari', week: 4, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-404', word: 'Yarın', category: 'zaman_kavramlari', week: 4, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-405', word: 'Her gün', category: 'zaman_kavramlari', week: 4, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-406', word: 'Hafta', category: 'zaman_kavramlari', week: 4, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-407', word: 'Hafta içi', category: 'zaman_kavramlari', week: 4, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-408', word: 'Hafta sonu', category: 'zaman_kavramlari', week: 4, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-409', word: 'Erken', category: 'zaman_kavramlari', week: 4, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-410', word: 'Geç', category: 'zaman_kavramlari', week: 4, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-411', word: 'Önce', category: 'zaman_kavramlari', week: 4, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-412', word: 'Sonra', category: 'zaman_kavramlari', week: 4, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-413', word: 'Saat (Bulmak)', category: 'zaman_kavramlari', week: 4, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-414', word: 'Saniye', category: 'zaman_kavramlari', week: 4, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-415', word: 'Dakika', category: 'zaman_kavramlari', week: 4, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-416', word: 'Zaman', category: 'zaman_kavramlari', week: 4, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-417', word: 'Ay', category: 'zaman_kavramlari', week: 4, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-418', word: 'Yıl - Sene', category: 'zaman_kavramlari', week: 4, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-419', word: 'Hemen - Şimdi', category: 'zaman_kavramlari', week: 4, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-420', word: 'Tarih', category: 'zaman_kavramlari', week: 4, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-421', word: 'Takvim', category: 'zaman_kavramlari', week: 4, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-422', word: 'Sabah', category: 'zaman_kavramlari', week: 4, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-423', word: 'Öğlen', category: 'zaman_kavramlari', week: 4, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-424', word: 'Akşam', category: 'zaman_kavramlari', week: 4, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-425', word: 'Gece', category: 'zaman_kavramlari', week: 4, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-426', word: 'Gündüz', category: 'zaman_kavramlari', week: 4, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-427', word: 'İkindi', category: 'zaman_kavramlari', week: 4, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-428', word: 'Günlük', category: 'zaman_kavramlari', week: 4, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },

  // ==========================================
  // 4. HAFTA: GÜNLER (7 Kelime)
  // ==========================================
  { id: 'w-429', word: 'Pazartesi', category: 'gunler', week: 4, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-430', word: 'Salı', category: 'gunler', week: 4, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-431', word: 'Çarşamba', category: 'gunler', week: 4, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-432', word: 'Perşembe', category: 'gunler', week: 4, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-433', word: 'Cuma', category: 'gunler', week: 4, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-434', word: 'Cumartesi', category: 'gunler', week: 4, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-435', word: 'Pazar', category: 'gunler', week: 4, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },

  // ==========================================
  // 4. HAFTA: AYLAR (12 Kelime)
  // ==========================================
  { id: 'w-436', word: 'Ocak', category: 'aylar', week: 4, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-437', word: 'Şubat', category: 'aylar', week: 4, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-438', word: 'Mart', category: 'aylar', week: 4, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-439', word: 'Nisan', category: 'aylar', week: 4, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-440', word: 'Mayıs', category: 'aylar', week: 4, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-441', word: 'Haziran', category: 'aylar', week: 4, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-442', word: 'Temmuz', category: 'aylar', week: 4, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-443', word: 'Ağustos', category: 'aylar', week: 4, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-444', word: 'Eylül', category: 'aylar', week: 4, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-445', word: 'Ekim', category: 'aylar', week: 4, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-446', word: 'Kasım', category: 'aylar', week: 4, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-447', word: 'Aralık', category: 'aylar', week: 4, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },

  // ==========================================
  // 4. HAFTA: MEVSİMLER (4 Kelime)
  // ==========================================
  { id: 'w-448', word: 'İlkbahar', category: 'mevsimler', week: 4, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-449', word: 'Yaz', category: 'mevsimler', week: 4, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-450', word: 'Sonbahar', category: 'mevsimler', week: 4, ytUrl: '', notes: '', clickCount: 0, status: 'learning' },
  { id: 'w-451', word: 'Kış', category: 'mevsimler', week: 4, ytUrl: '', notes: '', clickCount: 0, status: 'learning' }
];

export const initialSentences = [];
