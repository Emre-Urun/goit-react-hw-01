# 🧩 React Profil Uygulaması

Bu proje, React kullanılarak oluşturulmuş bir **kullanıcı profili, arkadaş listesi ve işlem geçmişi** uygulamasıdır.  
Uygulama, verileri JSON dosyalarından alarak bileşen yapısı üzerinden dinamik biçimde ekrana yansıtır.

---

## 🚀 Canlı Demo

🔗 **Vercel Uygulaması:** [https://goit-react-hw-01-eight-flame-47.vercel.app/](https://goit-react-hw-01-eight-flame-47.vercel.app/)  
📦 **GitHub Deposu:** [https://github.com/Emre-Urun/goit-react-hw-01](https://github.com/Emre-Urun/goit-react-hw-01)

---

## 🧱 Kullanılan Teknolojiler

- ⚛️ **React** – Bileşen tabanlı kullanıcı arayüzü oluşturmak için  
- 🧩 **JSX** – Dinamik içeriklerin kolayca render edilmesi için  
- 🎨 **CSS Modules** – Her bileşene özel, izole edilmiş stiller oluşturmak için  
- 📄 **JSON** – Statik veri kaynağı olarak kullanılmıştır  

---

## 📂 Proje Yapısı

src/
├── App.jsx
├── Profile.jsx
├── FriendList.jsx
├── TransactionHistory.jsx
├── Profile.module.css
├── FriendList.module.css
├── TransactionHistory.module.css
├── App.css
├── userData.json
├── friend.json
└── transactions.json

---

## ⚙️ Bileşenler

### 🧍‍♂️ Profile.jsx
Kullanıcının temel profil bilgilerini ve istatistiklerini gösterir.

**Props:**
| Prop | Açıklama |
|------|-----------|
| `name` | Kullanıcının adı |
| `tag` | Kullanıcı etiketi (@etiket) |
| `location` | Kullanıcının konumu |
| `image` | Profil fotoğrafı |
| `stats` | Takipçi, görüntülenme ve beğeni istatistikleri |

---

### 👥 FriendList.jsx
Arkadaş listesini çevrim içi/dışı durumu ile birlikte gösterir.

**Props:**
| Prop | Açıklama |
|------|-----------|
| `avatar` | Arkadaşın profil fotoğrafı |
| `name` | Arkadaşın adı |
| `status` | Çevrim içi (`true`) veya çevrim dışı (`false`) bilgisi |

---

### 💳 TransactionHistory.jsx
Kullanıcının işlem geçmişini tablo halinde listeler.

**Props:**
| Prop | Açıklama |
|------|-----------|
| `items` | İşlem geçmişi (id, type, amount, currency alanlarını içerir) |

---

## 🧩 App.jsx
Tüm bileşenleri bir araya getiren ana bileşendir.  
JSON dosyalarından alınan verileri uygun bileşenlere `props` olarak iletir.

---

## 🖥️ Kurulum ve Çalıştırma

1. Projeyi klonlayın:
   ```bash
   git clone https://github.com/Emre-Urun/goit-react-hw-01
   
2. Klasöre girin:
   cd goit-react-hw-01

3. Bağımlılıkları yükleyin:
   npm install

4. Geliştirme sunucusunu başlatın:
   npm run dev

5. Tarayıcınızda şu adrese gidin:
   http://localhost:5173


## 📜 Lisans

Bu proje eğitim amaçlı hazırlanmıştır.
© 2025 - Emre Ürün
