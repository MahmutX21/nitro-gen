/*
 * Hızlı ön ek ayarı:
 * Aşağıdaki PROMO_PREFIX ve GIFT_PREFIX değerlerini düzenle.
 * MX-TEST- bölümünü koru; ayırıcı karakter de bu değerin içindedir.
 * Örnek: 'MX-TEST-PROMO-' -> 'MX-TEST-MY_PROMO_' (sondaki _ de çıktıda kullanılır).
 */
window.MX_GEN_CONFIG = Object.freeze({
  PROMO_PREFIX: 'https://promos.discord.gg/_',
  GIFT_PREFIX: 'https://discord.gift/_',
});
