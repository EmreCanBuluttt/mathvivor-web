/* Mathvivor — iletişim ayarları. Bu dosya build gerektirmez; kaydedip yayınlamak yeterli.
   phones   : sitede gösterilen telefonlar (görünen biçimde)
   whatsapp : WhatsApp numarası, yalnız rakam ve ülke koduyla (örn. 905321234567); boşsa WhatsApp düğmeleri gizlenir
   whatsappUser : WhatsApp kullanıcı adı (örn. @adsoyad); iletişim sayfasında numaranın altında yazar, boşsa gizlenir
   email    : e-posta adresi; boşsa e-posta satırları gizlenir
   instagram : Instagram kullanıcı adı, @ olmadan; boşsa Instagram bağlantıları gizlenir
   formEndpoint : mesaj kartını e-posta olarak ileten servisin adresi (Web3Forms)
   formKey  : o servisin info@ adresi için verdiği anahtar; gizli değildir, sayfada görünür.
              Boşsa mesaj kartı, ziyaretçinin kendi e-postasında hazır bir taslak açar */
window.MATHVIVOR_CONFIG = {
  phones: ["+90 533 790 06 70", "+90 532 305 16 93"],
  whatsapp: "905337900670",
  whatsappUser: "@levendozbek",
  email: "info@mathvivor.com",
  instagram: "mathvivorturkiye",
  formEndpoint: "https://api.web3forms.com/submit",
  formKey: ""
};
