# Gün Projesi 1: Team Builder

Takım içinde bazı görevler aksamaya başladı. Kim hangi görevi üstleniyor, hangi projeyi yapıyor bilmek takip etmek gerekiyor. Yöneticin senden -bu sorunu çözebilmek adına, bir takım uygulaması yapmanı istedi.

Senden beklenen;
[ ] https://i.ibb.co/sgm1CXy/s7d2-project.png adresindeki gibi bir form oluşturmak. Reactstrap ile yapabilirsin.
[ ] tüm kullanıcı listesini tutmak için bir state tanımlaman, bu state'e kayıt olan kullanıcıyı eklemek için addUser isimli bir fonksiyon yazman.
[ ] kullanıcıları kayıt etmek için formun submit'ini https://reqres.in/api/users adresine atabilirsin.
[ ] gelen response başarılı ise kullanıcıyı tanımladığın kullanıcılar state'ine ekleyebilirsin.
[ ] gelen response başarılı ise form'u sıfırlamalısın.
[ ] SideBar'da kullanıcıları https://i.ibb.co/RbHRfFS/s7d2-project-sidebar.png örneğinde olduğu gibi aşağıdaki yapıda div.side-container içinde listeleyebilirsin. (Yeni kullanıcı eklendikçe bu liste güncellenmeli)

<div class="side-container">
  <h2>Users</h2>
  <div class="user-item">Emre Şahiner</div>
</div>

## Önemli Notlar

- Proje dizinindeki `user.json` dosyasını bulun ve `user_id` alanını NextGen proje ekranında görünen kendi `user_id` değeriniz ile güncelleyin.
- Geliştirme sırasında testleri izlemek için `npm test` komutunu kullanın.
- Testleri çalıştırıp skoru NextGen'e kaydetmek için `npm run sendresults` komutunu kullanın.
